import type { ALevelCombination } from "../types"

export const programmes = [
  {
    id: "olevel",
    level: "Ordinary Level",
    code: "O-Level",
    summary: "A broad lower-secondary foundation that develops literacy, numeracy, practical skills and confident thinking.",
    subjects: ["Mathematics", "English", "Biology", "Chemistry", "Physics", "Geography", "History", "Literature", "Agriculture", "ICT", "Entrepreneurship", "Religious Education"],
    approach: ["Concept-first teaching", "Regular continuous assessment", "Practical laboratory work", "Guided revision and study skills"],
    icon: "book"
  },
  {
    id: "alevel",
    level: "Advanced Level",
    code: "A-Level",
    summary: "Focused upper-secondary pathways that prepare learners for university, professional training and responsible leadership.",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Agriculture", "Entrepreneurship", "Economics", "Geography", "History", "Literature", "Divinity", "ICT"],
    approach: ["S.5 subject combinations (PCM, PEM, BCM, BAG, GEA)", "Seminar-style discussion", "Research and independent study", "Career and university guidance"],
    icon: "graduation"
  }
]

export const aLevelCombinations: ALevelCombination[] = [
  { code: "PCM", subjects: "Physics, Chemistry, Mathematics", pathways: "Engineering, Medicine, Pharmacy" },
  { code: "PEM", subjects: "Physics, Entrepreneurship, Mathematics", pathways: "Engineering, Business, Accounting" },
  { code: "BCM", subjects: "Biology, Chemistry, Mathematics", pathways: "Medicine, Nursing, Pharmacy" },
  { code: "BAG", subjects: "Biology, Agriculture, Geography", pathways: "Agriculture, Veterinary, Environment" },
  { code: "GEA", subjects: "Geography, Entrepreneurship, Agriculture", pathways: "Agribusiness, Business, Economics" }
]

export const aLevelCombinationsNote = "New A-Level combinations coming soon for 2027."

export const subjectGroups = [
  { title: "Sciences", description: "Biology, Chemistry, Physics, Mathematics and practical laboratory work.", icon: "flask", colour: "bg-blue-50 text-royal" },
  { title: "Arts & Humanities", description: "History, Geography, Literature, Divinity and the study of people and place.", icon: "globe", colour: "bg-amber-50 text-gold-dark" },
  { title: "Business & ICT", description: "Entrepreneurship, Economics and digital confidence for a changing world.", icon: "laptop", colour: "bg-emerald-50 text-growth" }
]

export const supportPillars = [
  { title: "Continuous assessment", text: "Frequent feedback helps learners understand progress before examinations." },
  { title: "Guided revision", text: "Structured study sessions build memory, confidence and independent habits." },
  { title: "Learner mentoring", text: "Class teachers and dormitory staff provide pastoral and academic support." },
  { title: "Career guidance", text: "Pathway conversations connect subject choices with future opportunities." }
]
