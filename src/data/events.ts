import type { SchoolEvent } from "../types"

export const events: SchoolEvent[] = [
  { id: "e1", title: "Term opening and orientation", date: "2026-02-02", time: "8:00 AM", venue: "School assembly ground", category: "Academic", description: "Welcome back, class allocation and orientation for new learners. Demonstration event.", demo: true },
  { id: "e2", title: "Parents' academic review", date: "2026-03-14", time: "10:00 AM", venue: "Main hall", category: "Community", description: "A demonstration parents' meeting focused on learner progress and school priorities.", demo: true },
  { id: "e3", title: "Inter-house sports day", date: "2026-03-28", time: "8:30 AM", venue: "School field", category: "Sports", description: "Athletics, ball games and house spirit. Demonstration event.", demo: true },
  { id: "e4", title: "Science and innovation showcase", date: "2026-04-11", time: "9:00 AM", venue: "Science block", category: "Academic", description: "Learner projects, practical demonstrations and science conversations. Demonstration event.", demo: true },
  { id: "e5", title: "Boarding community evening", date: "2026-04-25", time: "6:00 PM", venue: "Dining hall", category: "Boarding", description: "A demonstration evening of performance, reflection and community building.", demo: true },
  { id: "e6", title: "End-of-term assembly", date: "2026-05-01", time: "9:00 AM", venue: "Assembly ground", category: "Academic", description: "Recognition, reflection and closing remarks for the term. Demonstration event.", demo: true }
]
