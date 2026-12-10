import type { AcademicLevel, BoardingPathway, FeeCategory, FeeItem } from "../types"

export const registrationFee: FeeItem = {
  id: "registration-fee",
  label: "Registration Fee",
  amount: 25000,
  confirmed: true,
  frequency: "one-time",
  note: "One-time registration fee payable on admission for new O-Level and A-Level students."
}

export const feeCategories: FeeCategory[] = [
  {
    id: "o-day",
    level: "O-Level",
    pathway: "Day",
    name: "O-Level Day",
    tagline: "Lower-secondary learning while returning home each day.",
    amount: 200000,
    confirmed: true,
    includes: ["O-Level tuition and school programme", "Access to classrooms, science labs and ICT", "Day scholar welfare and academic support"],
    accent: "from-royal to-blue-500"
  },
  {
    id: "o-boarding",
    level: "O-Level",
    pathway: "Boarding",
    name: "O-Level Boarding",
    tagline: "Structured residential life with supervised study for O-Level learners.",
    amount: 430000,
    confirmed: true,
    includes: ["O-Level tuition and school programme", "Boarding accommodation and residential welfare", "Meals and supervised evening preps"],
    accent: "from-navy to-royal"
  },
  {
    id: "a-day",
    level: "A-Level",
    pathway: "Day",
    name: "A-Level Day",
    tagline: "Focused upper-secondary combinations for day scholars.",
    amount: 250000,
    confirmed: true,
    includes: ["A-Level tuition and combination teaching", "Laboratory practicals, library and ICT access", "Career and university pathway guidance"],
    accent: "from-royal-dark to-royal"
  },
  {
    id: "a-boarding",
    level: "A-Level",
    pathway: "Boarding",
    name: "A-Level Hostel / Boarding",
    tagline: "Dedicated residential study environment for S.5 & S.6 candidates.",
    amount: 470000,
    confirmed: true,
    includes: ["A-Level tuition and combination teaching", "Hostel / boarding accommodation and welfare", "Meals and extended supervised study"],
    accent: "from-navy to-navy-light"
  }
]

export const otherCharges: FeeItem[] = [registrationFee]

export const feeTerms = ["Term I", "Term II", "Term III"] as const

export const getTermFeeAmount = (level: AcademicLevel, pathway: BoardingPathway): number => {
  const match = feeCategories.find(f => f.level === level && f.pathway === pathway)
  return match ? match.amount : 200000
}

export const feeFaqs = [
  { q: "Are the published fees per term?", a: "Yes. O-Level Day (UGX 200,000), O-Level Boarding (UGX 430,000), A-Level Day (UGX 250,000) and A-Level Hostel / Boarding (UGX 470,000) are termly school fees. The UGX 25,000 registration fee is a one-time admission charge." },
  { q: "What is the registration fee for new students?", a: "All new students pay a one-time Registration Fee of UGX 25,000 upon registration." },
  { q: "What is included in boarding / hostel fees?", a: "Boarding and hostel fees cover tuition, accommodation, school meals, residential welfare and supervised study sessions." },
  { q: "Can fees be paid in instalments?", a: "Please contact the school bursar on +256 777 227021 or +256 757 941442 (WhatsApp available) to discuss payment arrangements." },
  { q: "Are uniform and scholastic materials included?", a: "Uniforms and personal scholastic items are separate from tuition fees. Contact the school office for the full joining requirements list." }
]

export const formatUGX = (amount: number) =>
  new Intl.NumberFormat("en-UG", { style: "currency", currency: "UGX", maximumFractionDigits: 0 }).format(amount)
