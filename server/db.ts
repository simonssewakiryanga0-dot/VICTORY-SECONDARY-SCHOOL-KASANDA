import fs from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const dbPath = process.env.DATABASE_PATH?.trim()
  ? path.resolve(process.env.DATABASE_PATH.trim())
  : path.resolve(__dirname, '..', 'data', 'victory_school.db')
fs.mkdirSync(path.dirname(dbPath), { recursive: true })

export const db = new DatabaseSync(dbPath)

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_number TEXT NOT NULL UNIQUE,
    student_name TEXT NOT NULL,
    date_of_birth TEXT NOT NULL,
    gender TEXT NOT NULL,
    level TEXT NOT NULL,
    combination TEXT NOT NULL DEFAULT '',
    parent_name TEXT NOT NULL,
    relationship TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    district TEXT NOT NULL,
    previous_school TEXT NOT NULL,
    boarding TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    registration_fee_ugx INTEGER NOT NULL DEFAULT 25000,
    estimated_term_fee_ugx INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Reviewed', 'Admitted', 'Contacted', 'Rejected')),
    admin_notes TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_number TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Unread' CHECK (status IN ('Unread', 'Read', 'Replied')),
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);
  CREATE INDEX IF NOT EXISTS idx_applications_level ON applications(level);
  CREATE INDEX IF NOT EXISTS idx_applications_created_at ON applications(created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_contacts_status ON contacts(status);
  CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);
`)

export type ApplicationStatus = 'Pending' | 'Reviewed' | 'Admitted' | 'Contacted' | 'Rejected'
export type ContactStatus = 'Unread' | 'Read' | 'Replied'

export interface ApplicationRow {
  id: number
  reference_number: string
  student_name: string
  date_of_birth: string
  gender: string
  level: string
  combination: string
  parent_name: string
  relationship: string
  phone: string
  email: string
  district: string
  previous_school: string
  boarding: string
  notes: string
  registration_fee_ugx: number
  estimated_term_fee_ugx: number
  status: ApplicationStatus
  admin_notes: string | null
  created_at: string
}

export interface ContactRow {
  id: number
  reference_number: string
  name: string
  email: string
  phone: string
  subject: string
  message: string
  status: ContactStatus
  created_at: string
}

export interface NewApplicationInput {
  studentName: string
  dateOfBirth: string
  gender: string
  level: string
  combination: string
  parentName: string
  relationship: string
  phone: string
  email: string
  district: string
  previousSchool: string
  boarding: string
  notes: string
  registrationFeeUGX: number
  estimatedTermFeeUGX: number
}

export interface NewContactInput {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export function insertApplication(input: NewApplicationInput): ApplicationRow {
  const createdAt = new Date().toISOString()
  db.exec('BEGIN IMMEDIATE')
  try {
    const nextRow = db.prepare('SELECT COALESCE(MAX(id), 0) + 1 AS nextId FROM applications').get() as { nextId: number }
    const referenceNumber = `VSS-2027-${String(nextRow.nextId).padStart(4, '0')}`

    const stmt = db.prepare(`
      INSERT INTO applications (
        reference_number, student_name, date_of_birth, gender, level, combination,
        parent_name, relationship, phone, email, district, previous_school,
        boarding, notes, registration_fee_ugx, estimated_term_fee_ugx, status, admin_notes, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', NULL, ?)
    `)

    const result = stmt.run(
      referenceNumber,
      input.studentName,
      input.dateOfBirth,
      input.gender,
      input.level,
      input.combination,
      input.parentName,
      input.relationship,
      input.phone,
      input.email,
      input.district,
      input.previousSchool,
      input.boarding,
      input.notes,
      input.registrationFeeUGX,
      input.estimatedTermFeeUGX,
      createdAt
    )

    const row = db.prepare('SELECT * FROM applications WHERE id = ?').get(Number(result.lastInsertRowid)) as unknown as ApplicationRow
    db.exec('COMMIT')
    return row
  } catch (err) {
    db.exec('ROLLBACK')
    throw err
  }
}

export function insertContact(input: NewContactInput): ContactRow {
  const createdAt = new Date().toISOString()
  db.exec('BEGIN IMMEDIATE')
  try {
    const nextRow = db.prepare('SELECT COALESCE(MAX(id), 0) + 1 AS nextId FROM contacts').get() as { nextId: number }
    const referenceNumber = `ENQ-2027-${String(nextRow.nextId).padStart(4, '0')}`

    const stmt = db.prepare(`
      INSERT INTO contacts (
        reference_number, name, email, phone, subject, message, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, 'Unread', ?)
    `)

    const result = stmt.run(
      referenceNumber,
      input.name,
      input.email,
      input.phone,
      input.subject,
      input.message,
      createdAt
    )

    const row = db.prepare('SELECT * FROM contacts WHERE id = ?').get(Number(result.lastInsertRowid)) as unknown as ContactRow
    db.exec('COMMIT')
    return row
  } catch (err) {
    db.exec('ROLLBACK')
    throw err
  }
}

export function listApplications(filters: { status?: string; level?: string; search?: string }): ApplicationRow[] {
  const clauses: string[] = []
  const params: string[] = []

  if (filters.status && filters.status !== 'All') {
    clauses.push('status = ?')
    params.push(filters.status)
  }
  if (filters.level && filters.level !== 'All') {
    clauses.push('level = ?')
    params.push(filters.level)
  }
  if (filters.search && filters.search.trim()) {
    const q = `%${filters.search.trim()}%`
    clauses.push('(student_name LIKE ? OR parent_name LIKE ? OR reference_number LIKE ? OR phone LIKE ? OR district LIKE ?)')
    params.push(q, q, q, q, q)
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : ''
  return db.prepare(`SELECT * FROM applications ${where} ORDER BY created_at DESC, id DESC`).all(...params) as unknown as ApplicationRow[]
}

export function updateApplicationById(id: number, patch: { status?: ApplicationStatus; admin_notes?: string | null }): ApplicationRow | null {
  const existing = db.prepare('SELECT * FROM applications WHERE id = ?').get(id) as unknown as ApplicationRow | undefined
  if (!existing) return null

  const nextStatus = patch.status ?? existing.status
  const nextNotes = patch.admin_notes !== undefined ? patch.admin_notes : existing.admin_notes

  db.prepare('UPDATE applications SET status = ?, admin_notes = ? WHERE id = ?').run(nextStatus, nextNotes, id)
  return db.prepare('SELECT * FROM applications WHERE id = ?').get(id) as unknown as ApplicationRow
}

export function listContacts(filters: { status?: string; search?: string }): ContactRow[] {
  const clauses: string[] = []
  const params: string[] = []

  if (filters.status && filters.status !== 'All') {
    clauses.push('status = ?')
    params.push(filters.status)
  }
  if (filters.search && filters.search.trim()) {
    const q = `%${filters.search.trim()}%`
    clauses.push('(name LIKE ? OR email LIKE ? OR phone LIKE ? OR subject LIKE ? OR message LIKE ? OR reference_number LIKE ?)')
    params.push(q, q, q, q, q, q)
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : ''
  return db.prepare(`SELECT * FROM contacts ${where} ORDER BY created_at DESC, id DESC`).all(...params) as unknown as ContactRow[]
}

export function updateContactById(id: number, status: ContactStatus): ContactRow | null {
  const existing = db.prepare('SELECT * FROM contacts WHERE id = ?').get(id) as unknown as ContactRow | undefined
  if (!existing) return null

  db.prepare('UPDATE contacts SET status = ? WHERE id = ?').run(status, id)
  return db.prepare('SELECT * FROM contacts WHERE id = ?').get(id) as unknown as ContactRow
}

export function getDashboardStats() {
  const totalApplications = (db.prepare('SELECT COUNT(*) AS c FROM applications').get() as { c: number }).c
  const pendingApplications = (db.prepare("SELECT COUNT(*) AS c FROM applications WHERE status = 'Pending'").get() as { c: number }).c
  const admittedApplications = (db.prepare("SELECT COUNT(*) AS c FROM applications WHERE status = 'Admitted'").get() as { c: number }).c
  const unreadContacts = (db.prepare("SELECT COUNT(*) AS c FROM contacts WHERE status = 'Unread'").get() as { c: number }).c
  const totalContacts = (db.prepare('SELECT COUNT(*) AS c FROM contacts').get() as { c: number }).c

  return {
    totalApplications,
    pendingApplications,
    admittedApplications,
    unreadContacts,
    totalContacts
  }
}
