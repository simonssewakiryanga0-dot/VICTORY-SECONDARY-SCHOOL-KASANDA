export const schoolInfo = {
  name: "Victory Secondary School",
  shortName: "Victory S.S.",
  location: "Kassanda",
  description: "Co-educational boarding and day school offering both O-Level and A-Level education.",
  motto: "Sound and Shine",
  admissionsMotto: "Excellence • Discipline • Success",
  tagline: "Co-educational boarding and day school offering both O-Level and A-Level education in Kassanda, Uganda.",
  vision: "To create a learning community in which one can develop his / her intellectual, social, moral and spiritual values.",
  coreValuesSummary: "We encourage and promote integrity and honesty in all our dealings. Team work and networking. Exposure to numerous opportunities i.e. Academics, sports and games, and social interaction.",
  district: "Kassanda District, Uganda",
  poBox: "P.O. Box 24, Kassanda, Uganda",
  address: "P.O. Box 24, Kassanda, Uganda — Kassanda District town, near Kyato Hotel, approximately 20 km from Myanzi.",
  phone: "+256 777 227021 / +256 757 941442",
  phonePrimary: "+256 777 227021",
  phoneSecondary: "+256 757 941442",
  phoneHref: "tel:+256777227021",
  secondaryPhoneHref: "tel:+256757941442",
  email: "kassandavictoryss@gmail.com",
  emailHref: "mailto:kassandavictoryss@gmail.com",
  whatsapp: "256757941442",
  whatsappDisplay: "+256 757 941442",
  facebook: "https://www.facebook.com/victorysecschkassanda/",
  youtube: "https://youtu.be/NBqWGvhzVks?si=Rth_Rwsukal_v4yg",
  tiktok: "https://www.tiktok.com/@ssebayindaisa?lang=en",
  mapQuery: "Kassanda District town near Kyato Hotel Uganda",
  officeHours: "Monday – Friday, 8:00 AM – 5:00 PM",
  stats: [
    { label: "Academic programmes", value: "O & A Level", icon: "book" },
    { label: "Co-educational", value: "Day & Boarding", icon: "home" },
    { label: "District", value: "Kassanda", icon: "map" },
    { label: "School motto", value: "Sound and Shine", icon: "star" }
  ],
  values: [
    { title: "Integrity & Honesty", description: "We encourage and promote integrity and honesty in all our dealings.", icon: "scale" },
    { title: "Teamwork & Networking", description: "Building strong collaboration among students, teachers, parents and the wider community.", icon: "users" },
    { title: "Academic Excellence", description: "High expectations supported by deliberate teaching, practicals and guided study.", icon: "award" },
    { title: "Discipline", description: "Consistent habits, respectful conduct and personal responsibility.", icon: "shield" },
    { title: "Sports & Co-Curricular Exposure", description: "Exposure to academics, sports and games, MDD, fieldwork and social interaction.", icon: "sprout" },
    { title: "Moral & Spiritual Growth", description: "Developing intellectual, social, moral and spiritual values in every learner.", icon: "heart" }
  ],
  leadership: [
    { role: "Office of the Director", name: "School Director", note: "Guiding excellence, discipline and academic success" },
    { role: "Deputy Principal, Academics", name: "Name to be confirmed", note: "Profile placeholder" },
    { role: "Director of Studies", name: "Name to be confirmed", note: "Profile placeholder" },
    { role: "Dean of Students", name: "Name to be confirmed", note: "Profile placeholder" }
  ]
}

export const getWhatsAppHref = (message = "Hello Victory Secondary School, I would like to inquire about admissions.") =>
  `https://wa.me/${schoolInfo.whatsapp}?text=${encodeURIComponent(message)}`

export const demoNotice = "Some items remain demonstration placeholders until updated by school administration."
