import nodemailer from 'nodemailer'
import type { ApplicationRow, ContactRow } from './db.ts'

const SCHOOL_NAME = 'Victory Secondary School Kassanda'
const SCHOOL_PHONES = '+256 777 227021 / +256 757 941442'
const SCHOOL_EMAIL = 'kassandavictoryss@gmail.com'

function escapeHtml(value: string | number | null | undefined): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatUGX(amount: number): string {
  return `UGX ${new Intl.NumberFormat('en-UG', { maximumFractionDigits: 0 }).format(amount)}`
}

function getTransporter() {
  const host = process.env.SMTP_HOST?.trim()
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.trim()

  if (!host || !user || !pass) {
    return null
  }

  const port = Number(process.env.SMTP_PORT || 587)
  const secure = process.env.SMTP_SECURE === 'true' || port === 465

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass }
  })
}

async function sendEmail(options: { to: string; subject: string; html: string; text: string }) {
  const transporter = getTransporter()
  const from = process.env.SMTP_FROM?.trim() || `${SCHOOL_NAME} <${SCHOOL_EMAIL}>`

  if (!transporter) {
    console.log('\n================ [EMAIL FALLBACK - SMTP NOT CONFIGURED] ================')
    console.log(`From:    ${from}`)
    console.log(`To:      ${options.to}`)
    console.log(`Subject: ${options.subject}`)
    console.log('------------------------------------------------------------------------')
    console.log(options.text)
    console.log('========================================================================\n')
    return { delivered: false, mode: 'console-fallback' as const }
  }

  try {
    await transporter.sendMail({ from, ...options })
    return { delivered: true, mode: 'smtp' as const }
  } catch (err) {
    console.error('[Mailer Error] Failed to send email via SMTP:', err)
    console.log('[Mailer Fallback Copy]', { to: options.to, subject: options.subject, text: options.text })
    return { delivered: false, mode: 'smtp-error-fallback' as const }
  }
}

export async function sendApplicationNotifications(app: ApplicationRow) {
  const alertEmail = process.env.SCHOOL_ALERT_EMAIL?.trim() || SCHOOL_EMAIL
  const pathwayLabel = app.level === 'A-Level' && app.boarding === 'Boarding' ? 'Hostel / Boarding' : app.boarding

  const schoolHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #0b1f3a;">
      <div style="background: #0b1f3a; color: #ffffff; padding: 24px 28px; border-radius: 14px 14px 0 0;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #f4b400; font-weight: bold;">New Online Application</p>
        <h2 style="margin: 8px 0 0; font-size: 22px;">${SCHOOL_NAME}</h2>
        <p style="margin: 6px 0 0; font-size: 14px; color: #cbd5e1;">Reference: <strong style="color: #f4b400;">${escapeHtml(app.reference_number)}</strong></p>
      </div>
      <div style="border: 1px solid #e2e8f0; border-top: none; padding: 24px 28px; border-radius: 0 0 14px 14px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #64748b; width: 40%;">Student Name</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(app.student_name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Date of Birth / Gender</td><td style="padding: 8px 0;">${escapeHtml(app.date_of_birth)} · ${escapeHtml(app.gender)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Level & Pathway</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(app.level)} · ${escapeHtml(pathwayLabel)}</td></tr>
          ${app.combination ? `<tr><td style="padding: 8px 0; color: #64748b;">A-Level Combination</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(app.combination)}</td></tr>` : ''}
          <tr><td style="padding: 8px 0; color: #64748b;">Parent / Guardian</td><td style="padding: 8px 0;">${escapeHtml(app.parent_name)} (${escapeHtml(app.relationship)})</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Phone</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(app.phone)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Email</td><td style="padding: 8px 0;">${escapeHtml(app.email || 'Not provided')}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">District</td><td style="padding: 8px 0;">${escapeHtml(app.district)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Previous School</td><td style="padding: 8px 0;">${escapeHtml(app.previous_school)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Estimated Termly Fee</td><td style="padding: 8px 0; font-weight: bold;">${formatUGX(app.estimated_term_fee_ugx)} + ${formatUGX(app.registration_fee_ugx)} Registration</td></tr>
          ${app.notes ? `<tr><td style="padding: 8px 0; color: #64748b; vertical-align: top;">Additional Notes</td><td style="padding: 8px 0;">${escapeHtml(app.notes)}</td></tr>` : ''}
        </table>
      </div>
    </div>
  `

  const schoolText = [
    `NEW APPLICATION — ${SCHOOL_NAME}`,
    `Reference: ${app.reference_number}`,
    `Student: ${app.student_name} (${app.gender}, DOB: ${app.date_of_birth})`,
    `Level: ${app.level} · ${pathwayLabel}${app.combination ? ` · Combination: ${app.combination}` : ''}`,
    `Parent/Guardian: ${app.parent_name} (${app.relationship})`,
    `Phone: ${app.phone} | Email: ${app.email || 'Not provided'}`,
    `District: ${app.district} | Previous School: ${app.previous_school}`,
    `Fees: ${formatUGX(app.estimated_term_fee_ugx)} / term + ${formatUGX(app.registration_fee_ugx)} one-time registration`,
    app.notes ? `Notes: ${app.notes}` : ''
  ].filter(Boolean).join('\n')

  await sendEmail({
    to: alertEmail,
    subject: `[New Application ${app.reference_number}] ${app.student_name} (${app.level})`,
    html: schoolHtml,
    text: schoolText
  })

  if (app.email) {
    const applicantHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #0b1f3a;">
        <div style="background: #0b1f3a; color: #ffffff; padding: 24px 28px; border-radius: 14px 14px 0 0;">
          <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #f4b400; font-weight: bold;">Sound and Shine</p>
          <h2 style="margin: 8px 0 0; font-size: 22px;">${SCHOOL_NAME}</h2>
          <p style="margin: 6px 0 0; font-size: 13px; color: #cbd5e1;">P.O. Box 24, Kassanda, Uganda</p>
        </div>
        <div style="border: 1px solid #e2e8f0; border-top: none; padding: 26px 28px; border-radius: 0 0 14px 14px; background: #ffffff; line-height: 1.65;">
          <p>Dear <strong>${escapeHtml(app.parent_name)}</strong>,</p>
          <p>Thank you for submitting an admission application for <strong>${escapeHtml(app.student_name)}</strong> to <strong>${SCHOOL_NAME}</strong>.</p>
          <div style="background: #f8fafc; border-left: 4px solid #f4b400; padding: 14px 18px; margin: 18px 0; border-radius: 8px;">
            <p style="margin: 0; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #64748b;">Application Reference Number</p>
            <p style="margin: 4px 0 0; font-size: 22px; font-weight: bold; color: #0b1f3a;">${escapeHtml(app.reference_number)}</p>
          </div>
          <p><strong>Programme Applied For:</strong> ${escapeHtml(app.level)} (${escapeHtml(pathwayLabel)})${app.combination ? ` — Combination: ${escapeHtml(app.combination)}` : ''}<br/>
          <strong>Fee Summary:</strong> ${formatUGX(app.estimated_term_fee_ugx)} per term + ${formatUGX(app.registration_fee_ugx)} one-time registration fee.</p>
          <p>Our admissions office will review your application and contact you shortly. Please keep your reference number safe for follow-up.</p>
          <p style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 13px; color: #475569;">
            <strong>Admissions Office Contacts:</strong><br/>
            Telephone: ${SCHOOL_PHONES}<br/>
            WhatsApp: +256 757 941442<br/>
            Email: ${SCHOOL_EMAIL}
          </p>
        </div>
      </div>
    `

    const applicantText = [
      `Dear ${app.parent_name},`,
      '',
      `Thank you for applying for ${app.student_name} at ${SCHOOL_NAME}.`,
      `Your Application Reference Number is: ${app.reference_number}`,
      `Programme: ${app.level} (${pathwayLabel})${app.combination ? ` — Combination: ${app.combination}` : ''}`,
      `Estimated Fees: ${formatUGX(app.estimated_term_fee_ugx)} / term + ${formatUGX(app.registration_fee_ugx)} one-time registration fee.`,
      '',
      'Our admissions team will review your application and contact you soon.',
      `Telephone: ${SCHOOL_PHONES} | WhatsApp: +256 757 941442 | Email: ${SCHOOL_EMAIL}`
    ].join('\n')

    await sendEmail({
      to: app.email,
      subject: `Application Received (${app.reference_number}) — ${SCHOOL_NAME}`,
      html: applicantHtml,
      text: applicantText
    })
  }
}

export async function sendContactNotifications(contact: ContactRow) {
  const alertEmail = process.env.SCHOOL_ALERT_EMAIL?.trim() || SCHOOL_EMAIL

  const schoolHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #0b1f3a;">
      <div style="background: #0b1f3a; color: #ffffff; padding: 24px 28px; border-radius: 14px 14px 0 0;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #f4b400; font-weight: bold;">New Contact Enquiry</p>
        <h2 style="margin: 8px 0 0; font-size: 22px;">${SCHOOL_NAME}</h2>
        <p style="margin: 6px 0 0; font-size: 14px; color: #cbd5e1;">Reference: <strong style="color: #f4b400;">${escapeHtml(contact.reference_number)}</strong></p>
      </div>
      <div style="border: 1px solid #e2e8f0; border-top: none; padding: 24px 28px; border-radius: 0 0 14px 14px; background: #ffffff;">
        <p><strong>From:</strong> ${escapeHtml(contact.name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(contact.phone)} · <strong>Email:</strong> ${escapeHtml(contact.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(contact.subject)}</p>
        <div style="margin-top: 14px; padding: 14px; background: #f8fafc; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(contact.message)}</div>
      </div>
    </div>
  `

  const schoolText = [
    `NEW CONTACT ENQUIRY — ${SCHOOL_NAME}`,
    `Reference: ${contact.reference_number}`,
    `From: ${contact.name}`,
    `Phone: ${contact.phone} | Email: ${contact.email}`,
    `Subject: ${contact.subject}`,
    '',
    contact.message
  ].join('\n')

  await sendEmail({
    to: alertEmail,
    subject: `[Website Enquiry ${contact.reference_number}] ${contact.subject}`,
    html: schoolHtml,
    text: schoolText
  })
}
