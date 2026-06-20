// Single source of truth for Singhal Spine & Fracture Centre.
// All data is real (see DESIGN.md). Do not invent ratings, names or photos.

export const business = {
  name: "Singhal Spine & Fracture Centre",
  shortName: "Singhal Spine & Fracture Centre",
  doctor: "Dr. Raj Kumar",
  qualifications: "M.S. (Ortho)",
  role: "Senior Orthopaedic & Spine Surgeon",
  credentialsLine: "M.S. (Ortho) · Senior Orthopaedic & Spine Surgeon",
  category: "Orthopaedic & Spine Clinic",
  locality: "Rohini, North Delhi",
  url: "https://singhalspine.in",

  address: {
    line1: "E-1/38, Maharaja Agrasen Marg",
    line2: "Pocket 2, Sector 7A, Rohini",
    city: "Delhi",
    region: "Delhi",
    postalCode: "110085",
    country: "IN",
  },

  // Approximate clinic coordinates (Sector 7A, Rohini) for schema geo.
  geo: {
    latitude: 28.7158,
    longitude: 77.1102,
  },

  // From the clinic signboard.
  phones: [
    { label: "011-2706 2323", tel: "+911127062323", mobile: false },
    { label: "011-2793 2323", tel: "+911127932323", mobile: false },
    { label: "+91 98100 09947", tel: "+919810009947", mobile: true },
  ],

  // The mobile line drives tel: and WhatsApp actions.
  primaryTel: "+919810009947",
  whatsapp: "https://wa.me/919810009947",

  hours: {
    days: "Monday to Saturday",
    shifts: ["10:00 am to 12:00 pm", "6:00 pm to 9:00 pm"],
    closed: "Sunday closed",
  },

  caretaker: "Balam Singh",

  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Singhal+Spine+%26+Fracture+Centre+Rohini+Delhi",
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Singhal+Spine+%26+Fracture+Centre+Rohini+Delhi",
} as const;

export const fullAddress = `${business.address.line1}, ${business.address.line2}, ${business.address.city} ${business.address.postalCode}`;

// The signature passage — the doctor's philosophy in his own register (§ signature).
export const letter = {
  body: [
    "Before we talk about surgery, we talk about you.",
    "I take the time to understand your history, your pain and your life.",
    "Surgery is the last option I reach for, not the first.",
    "Many patients walk in expecting an operation and walk out with a plan that avoids one.",
  ],
};

// The consultation, step by step (§4) — encodes the real 15 to 20 minute process.
export const consultation = [
  {
    n: "01",
    title: "We listen to your full history, not just your scan.",
    body: "Fifteen to twenty unhurried minutes on how your pain began, what makes it worse and how it affects your day. The scan is one part of the picture, not the whole of it.",
  },
  {
    n: "02",
    title: "We examine and explain what is actually happening.",
    body: "A careful clinical examination, then a plain-language explanation of the cause. You leave understanding your own condition, not just a diagnosis you cannot pronounce.",
  },
  {
    n: "03",
    title: "We start with conservative treatment wherever possible.",
    body: "Medication, physiotherapy, posture and activity guidance, casting and follow up. Most spine and joint problems improve without an operating theatre.",
  },
  {
    n: "04",
    title: "If surgery is genuinely needed, we tell you honestly and guide you through it.",
    body: "When an operation is truly the right choice, you will hear it clearly, with the reasons, the options and what to expect at every step.",
  },
];

// Conditions we treat (§5) — grouped, plain language, with a one-line reassurance.
export const conditions = [
  {
    group: "Spine care",
    intro: "Back and neck pain, treated by a surgeon who reaches for surgery last.",
    items: [
      { name: "Back pain", note: "Lower and upper back pain assessed and managed conservatively first." },
      { name: "Neck pain", note: "Cervical pain, stiffness and related arm symptoms." },
      { name: "Slipped (herniated) disc", note: "A clear opinion on whether yours genuinely needs surgery." },
      { name: "Spine consultation", note: "A calm second opinion before you agree to any operation." },
    ],
  },
  {
    group: "Fracture management",
    intro: "From the first assessment through casting and on to full recovery.",
    items: [
      { name: "Fracture assessment", note: "Careful evaluation of the injury and the right way to treat it." },
      { name: "Casting & immobilisation", note: "Proper casting and support so the bone heals as it should." },
      { name: "Fracture treatment", note: "A treatment plan matched to your injury, age and daily life." },
      { name: "Follow up & recovery", note: "Reviewed at each stage until you are back on your feet." },
    ],
  },
  {
    group: "General orthopaedics",
    intro: "Joint and sports problems, and an honest second opinion when you want one.",
    items: [
      { name: "Joint pain", note: "Knee, shoulder, hip and other joints assessed and managed." },
      { name: "Sports injuries", note: "Strains, sprains and injuries guided through to recovery." },
      { name: "Consultations", note: "Unhurried time to understand what is actually wrong." },
      { name: "Second opinions", note: "A considered view before you commit to a major decision." },
    ],
  },
];

// One real, paraphrased patient experience (§6). No name, no photo.
export const story = {
  excerpt:
    "A patient brought his father here after three large hospitals had each told the family that surgery was the only way forward. Dr. Raj Kumar sat with them, went through the full history for the better part of twenty minutes, and examined him properly. He was not in a hurry to operate. With patient, conservative treatment and clear guidance, the father recovered, and the operation everyone had assumed was unavoidable was never needed.",
  attribution: "Paraphrased from a patient's account.",
};

export const nav = [
  { label: "The Doctor", href: "#doctor" },
  { label: "Conditions We Treat", href: "#conditions" },
  { label: "Visit", href: "#visit" },
];
