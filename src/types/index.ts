export interface NewsArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  body: string[]
  category: "Announcement" | "Academics" | "Sports" | "Achievement" | "School Life"
  date: string
  image: string
  featured?: boolean
  demo?: boolean
}

export interface SchoolEvent {
  id: string
  title: string
  date: string
  endDate?: string
  time: string
  venue: string
  category: "Academic" | "Sports" | "Community" | "Boarding"
  description: string
  demo?: boolean
}

export type GalleryCategory = "MDD" | "Prom Party" | "Graduation" | "Sports Day" | "School Life"

export interface GalleryImage {
  id: string
  src: string
  title: string
  alt: string
  category: GalleryCategory
  demo?: boolean
}

export interface GalleryVideo {
  id: string
  src?: string
  youtubeId?: string
  youtubeUrl?: string
  tiktokId?: string
  tiktokUrl?: string
  title: string
  category: GalleryCategory
  poster?: string
}

export type AcademicLevel = "O-Level" | "A-Level"

export type BoardingPathway = "Day" | "Boarding"

export type ALevelCombinationCode = "PCM" | "PEM" | "BCM" | "BAG" | "GEA"

export interface ALevelCombination {
  code: ALevelCombinationCode
  subjects: string
  pathways: string
}

export interface FeeItem {
  id: string
  label: string
  amount: number
  confirmed: boolean
  frequency: "one-time" | "per-term"
  note?: string
}

export interface FeeCategory {
  id: "o-day" | "o-boarding" | "a-day" | "a-boarding"
  level: AcademicLevel
  pathway: BoardingPathway
  name: string
  tagline: string
  amount: number
  confirmed: boolean
  includes: string[]
  accent: string
}

export interface ApplicationPayload {
  studentName: string
  dateOfBirth: string
  gender: "" | "Female" | "Male"
  level: AcademicLevel
  combination?: "" | ALevelCombinationCode | "Undecided"
  parentName: string
  relationship: "" | "Mother" | "Father" | "Guardian" | "Other"
  phone: string
  email: string
  district: string
  previousSchool: string
  boarding: BoardingPathway
  notes?: string
}

export interface ApplicationSubmission extends ApplicationPayload {
  reference: string
  registrationFeeUGX: number
  estimatedTermFeeUGX: number
  createdAt: string
}

export interface ContactPayload {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export interface ContactSubmission extends ContactPayload {
  reference: string
  createdAt: string
}
