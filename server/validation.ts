import type { ApplicationStatus, ContactStatus, NewApplicationInput, NewContactInput } from './db.ts'

export const ALLOWED_APPLICATION_STATUSES: readonly ApplicationStatus[] = [
  'Pending',
  'Reviewed',
  'Admitted',
  'Contacted',
  'Rejected'
]

export const ALLOWED_CONTACT_STATUSES: readonly ContactStatus[] = ['Unread', 'Read', 'Replied']

const ALLOWED_GENDERS = new Set(['Female', 'Male'])
const ALLOWED_LEVELS = new Set(['O-Level', 'A-Level'])
const ALLOWED_BOARDING = new Set(['Day', 'Boarding'])
const ALLOWED_RELATIONSHIPS = new Set(['Mother', 'Father', 'Guardian', 'Other'])
const ALLOWED_COMBINATIONS = new Set(['PCM', 'PEM', 'BCM', 'BAG', 'GEA', 'Undecided'])
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const REGISTRATION_FEE_UGX = 25000

const TERM_FEES: Record<string, number> = {
  'O-Level:Day': 200000,
  'O-Level:Boarding': 430000,
  'A-Level:Day': 250000,
  'A-Level:Boarding': 470000
}

function asString(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maxLen)
}

export function validateApplication(body: unknown): { data?: NewApplicationInput; errors?: Record<string, string> } {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>
  const errors: Record<string, string> = {}

  const studentName = asString(b.studentName, 160)
  const dateOfBirth = asString(b.dateOfBirth, 32)
  const gender = asString(b.gender, 20)
  const level = asString(b.level, 20)
  const rawCombination = asString(b.combination, 32)
  const parentName = asString(b.parentName, 160)
  const relationship = asString(b.relationship, 32)
  const phone = asString(b.phone, 40)
  const email = asString(b.email, 160)
  const district = asString(b.district, 120)
  const previousSchool = asString(b.previousSchool, 180)
  const boarding = asString(b.boarding, 20)
  const notes = asString(b.notes, 2000)

  if (studentName.length < 2) errors.studentName = 'Student full name is required.'
  if (!dateOfBirth) errors.dateOfBirth = 'Date of birth is required.'
  if (!ALLOWED_GENDERS.has(gender)) errors.gender = 'Please select Female or Male.'
  if (!ALLOWED_LEVELS.has(level)) errors.level = 'Please select O-Level or A-Level.'

  const combination = level === 'A-Level' ? rawCombination : ''
  if (level === 'A-Level' && !ALLOWED_COMBINATIONS.has(combination)) {
    errors.combination = 'Please select a valid A-Level combination (PCM, PEM, BCM, BAG, GEA, or Undecided).'
  }

  if (parentName.length < 2) errors.parentName = 'Parent or guardian name is required.'
  if (!ALLOWED_RELATIONSHIPS.has(relationship)) errors.relationship = 'Please select a valid relationship.'
  if (phone.replace(/\D/g, '').length < 9) errors.phone = 'Please enter a valid phone number.'
  if (email && !EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.'
  if (district.length < 2) errors.district = 'District is required.'
  if (previousSchool.length < 2) errors.previousSchool = 'Previous school is required.'
  if (!ALLOWED_BOARDING.has(boarding)) errors.boarding = 'Please select Day or Boarding.'

  if (Object.keys(errors).length > 0) {
    return { errors }
  }

  const estimatedTermFeeUGX = TERM_FEES[`${level}:${boarding}`] ?? 200000

  return {
    data: {
      studentName,
      dateOfBirth,
      gender,
      level,
      combination,
      parentName,
      relationship,
      phone,
      email,
      district,
      previousSchool,
      boarding,
      notes,
      registrationFeeUGX: REGISTRATION_FEE_UGX,
      estimatedTermFeeUGX
    }
  }
}

export function validateContact(body: unknown): { data?: NewContactInput; errors?: Record<string, string> } {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>
  const errors: Record<string, string> = {}

  const name = asString(b.name, 160)
  const email = asString(b.email, 160)
  const phone = asString(b.phone, 40)
  const subject = asString(b.subject, 200)
  const message = asString(b.message, 4000)

  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.'
  if (phone.replace(/\D/g, '').length < 9) errors.phone = 'Please enter a valid phone number.'
  if (subject.length < 2) errors.subject = 'Please add a subject.'
  if (message.length < 10) errors.message = 'Please write at least 10 characters.'

  if (Object.keys(errors).length > 0) {
    return { errors }
  }

  return {
    data: { name, email, phone, subject, message }
  }
}

export function isValidApplicationStatus(value: unknown): value is ApplicationStatus {
  return typeof value === 'string' && ALLOWED_APPLICATION_STATUSES.includes(value as ApplicationStatus)
}

export function isValidContactStatus(value: unknown): value is ContactStatus {
  return typeof value === 'string' && ALLOWED_CONTACT_STATUSES.includes(value as ContactStatus)
}
