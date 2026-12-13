import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cookieParser from 'cookie-parser'
import {
  dbPath,
  getDashboardStats,
  insertApplication,
  insertContact,
  listApplications,
  listContacts,
  updateApplicationById,
  updateContactById
} from './db.ts'
import {
  clearAdminCookie,
  requireAdmin,
  setAdminCookie,
  signAdminToken,
  verifyAdminPassword
} from './auth.ts'
import {
  isValidApplicationStatus,
  isValidContactStatus,
  validateApplication,
  validateContact
} from './validation.ts'
import { sendApplicationNotifications, sendContactNotifications } from './mailer.ts'
import { buildCsv } from './csv.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '..', 'dist')
const PORT = Number(process.env.PORT || 4000)

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use(express.json({ limit: '100kb' }))
app.use(cookieParser())

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, school: 'Victory Secondary School Kassanda', timestamp: new Date().toISOString() })
})

// Public: Submit Student Application
app.post('/api/applications', async (req, res) => {
  const { data, errors } = validateApplication(req.body)
  if (errors || !data) {
    res.status(400).json({
      success: false,
      message: 'Please correct the highlighted fields and try again.',
      errors
    })
    return
  }

  try {
    const saved = insertApplication(data)
    // Fire notifications safely without failing submission if SMTP is unavailable
    await sendApplicationNotifications(saved)

    res.status(201).json({
      success: true,
      referenceNumber: saved.reference_number,
      message: `Application received! Your reference number is ${saved.reference_number}.`,
      application: {
        id: saved.id,
        referenceNumber: saved.reference_number,
        level: saved.level,
        boarding: saved.boarding,
        combination: saved.combination,
        registrationFeeUGX: saved.registration_fee_ugx,
        estimatedTermFeeUGX: saved.estimated_term_fee_ugx,
        status: saved.status,
        createdAt: saved.created_at
      }
    })
  } catch (err) {
    console.error('[POST /api/applications] Error:', err)
    res.status(500).json({
      success: false,
      message: 'Something went wrong while saving your application. Please try again or call +256 777 227021.'
    })
  }
})

// Public: Submit Contact Enquiry
app.post('/api/contact', async (req, res) => {
  const { data, errors } = validateContact(req.body)
  if (errors || !data) {
    res.status(400).json({
      success: false,
      message: 'Please check your details and try again.',
      errors
    })
    return
  }

  try {
    const saved = insertContact(data)
    await sendContactNotifications(saved)

    res.status(201).json({
      success: true,
      referenceNumber: saved.reference_number,
      message: 'Thank you! Your enquiry has been received by Victory Secondary School Kassanda.'
    })
  } catch (err) {
    console.error('[POST /api/contact] Error:', err)
    res.status(500).json({
      success: false,
      message: 'Unable to save your enquiry right now. Please try again or reach us on WhatsApp (+256 757 941442).'
    })
  }
})

// Admin Auth
app.post('/api/admin/login', (req, res) => {
  const password = typeof req.body?.password === 'string' ? req.body.password : ''
  if (!password) {
    res.status(400).json({ success: false, message: 'Password is required.' })
    return
  }

  if (!verifyAdminPassword(password)) {
    res.status(401).json({ success: false, message: 'Invalid administrator password.' })
    return
  }

  const token = signAdminToken()
  setAdminCookie(res, token)
  res.json({ success: true, message: 'Signed in successfully.' })
})

app.post('/api/admin/logout', (_req, res) => {
  clearAdminCookie(res)
  res.json({ success: true, message: 'Signed out.' })
})

app.get('/api/admin/me', requireAdmin, (_req, res) => {
  res.json({ authenticated: true, stats: getDashboardStats() })
})

// Protected Admin: Applications
app.get('/api/admin/applications', requireAdmin, (req, res) => {
  const status = typeof req.query.status === 'string' ? req.query.status : undefined
  const level = typeof req.query.level === 'string' ? req.query.level : undefined
  const search = typeof req.query.search === 'string' ? req.query.search : undefined

  const applications = listApplications({ status, level, search })
  res.json({ success: true, applications, stats: getDashboardStats() })
})

app.patch('/api/admin/applications/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ success: false, message: 'Invalid application ID.' })
    return
  }

  const { status, admin_notes } = req.body ?? {}
  if (status !== undefined && !isValidApplicationStatus(status)) {
    res.status(400).json({
      success: false,
      message: 'Invalid status. Allowed: Pending, Reviewed, Admitted, Contacted, Rejected.'
    })
    return
  }
  if (admin_notes !== undefined && admin_notes !== null && typeof admin_notes !== 'string') {
    res.status(400).json({ success: false, message: 'admin_notes must be a string or null.' })
    return
  }

  const updated = updateApplicationById(id, {
    status,
    admin_notes: typeof admin_notes === 'string' ? admin_notes.trim().slice(0, 2000) : admin_notes
  })

  if (!updated) {
    res.status(404).json({ success: false, message: 'Application not found.' })
    return
  }

  res.json({ success: true, application: updated, stats: getDashboardStats() })
})

// Protected Admin: Contacts
app.get('/api/admin/contacts', requireAdmin, (req, res) => {
  const status = typeof req.query.status === 'string' ? req.query.status : undefined
  const search = typeof req.query.search === 'string' ? req.query.search : undefined

  const contacts = listContacts({ status, search })
  res.json({ success: true, contacts, stats: getDashboardStats() })
})

app.patch('/api/admin/contacts/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ success: false, message: 'Invalid contact ID.' })
    return
  }

  const { status } = req.body ?? {}
  if (!isValidContactStatus(status)) {
    res.status(400).json({ success: false, message: 'Invalid status. Allowed: Unread, Read, Replied.' })
    return
  }

  const updated = updateContactById(id, status)
  if (!updated) {
    res.status(404).json({ success: false, message: 'Contact message not found.' })
    return
  }

  res.json({ success: true, contact: updated, stats: getDashboardStats() })
})

// Protected Admin: CSV Exports
app.get('/api/admin/export/applications.csv', requireAdmin, (req, res) => {
  const status = typeof req.query.status === 'string' ? req.query.status : undefined
  const level = typeof req.query.level === 'string' ? req.query.level : undefined
  const search = typeof req.query.search === 'string' ? req.query.search : undefined

  const rows = listApplications({ status, level, search })
  const csv = buildCsv(rows as unknown as Record<string, unknown>[], [
    { key: 'reference_number', header: 'Reference Number' },
    { key: 'status', header: 'Status' },
    { key: 'student_name', header: 'Student Name' },
    { key: 'date_of_birth', header: 'Date of Birth' },
    { key: 'gender', header: 'Gender' },
    { key: 'level', header: 'Level' },
    { key: 'combination', header: 'A-Level Combination' },
    { key: 'boarding', header: 'Day / Boarding' },
    { key: 'parent_name', header: 'Parent / Guardian' },
    { key: 'relationship', header: 'Relationship' },
    { key: 'phone', header: 'Phone' },
    { key: 'email', header: 'Email' },
    { key: 'district', header: 'District' },
    { key: 'previous_school', header: 'Previous School' },
    { key: 'estimated_term_fee_ugx', header: 'Estimated Term Fee (UGX)' },
    { key: 'registration_fee_ugx', header: 'Registration Fee (UGX)' },
    { key: 'notes', header: 'Applicant Notes' },
    { key: 'admin_notes', header: 'Admin Notes' },
    { key: 'created_at', header: 'Submitted At' }
  ])

  res.setHeader('Content-Type', 'text/csv; charset=utf-8')
  res.setHeader('Content-Disposition', 'attachment; filename="victory-ss-applications-2027.csv"')
  res.send(csv)
})

app.get('/api/admin/export/contacts.csv', requireAdmin, (req, res) => {
  const status = typeof req.query.status === 'string' ? req.query.status : undefined
  const search = typeof req.query.search === 'string' ? req.query.search : undefined

  const rows = listContacts({ status, search })
  const csv = buildCsv(rows as unknown as Record<string, unknown>[], [
    { key: 'reference_number', header: 'Reference Number' },
    { key: 'status', header: 'Status' },
    { key: 'name', header: 'Name' },
    { key: 'phone', header: 'Phone' },
    { key: 'email', header: 'Email' },
    { key: 'subject', header: 'Subject' },
    { key: 'message', header: 'Message' },
    { key: 'created_at', header: 'Submitted At' }
  ])

  res.setHeader('Content-Type', 'text/csv; charset=utf-8')
  res.setHeader('Content-Disposition', 'attachment; filename="victory-ss-contact-enquiries.csv"')
  res.send(csv)
})

// API 404 handler
app.use('/api', (_req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found.' })
})

// Production: serve Vite build from dist/
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  app.use(express.static(distDir))
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) {
      next()
      return
    }
    res.sendFile(path.join(distDir, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Victory SS Kassanda backend running on http://localhost:${PORT}`)
  console.log(`SQLite database: ${dbPath}`)
})
