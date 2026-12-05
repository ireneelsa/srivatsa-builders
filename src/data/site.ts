/* ============================================================
   SINGLE SOURCE OF TRUTH FOR ALL CLIENT CONTENT.
   Change the company name, numbers, projects and phone numbers
   here only - nothing is hard-coded inside the components.
   Every `image` path below maps 1:1 to the IMAGE-PROMPTS.md pack.
   ============================================================ */

export const company = {
  name: "Srivatsa",
  nameFull: "Srivatsa Builders & Developers",
  tagline: "Building South India since 1987",
  established: 1987,
  city: "Coimbatore",
  state: "Tamil Nadu",
  phone: "+91 98400 00000",
  phoneHref: "tel:+919840000000",
  whatsapp: "https://wa.me/919840000000",
  email: "enquiry@srivatsabuilders.in",
  address: "No. 14, Trichy Road, Ramanathapuram, Coimbatore 641045",
  mapsEmbed:
    "https://www.google.com/maps?q=Coimbatore,Tamil+Nadu&output=embed",
  rera: "TN/29/Building/0123/2024",
  gst: "33AAAAA0000A1Z5",
};

export const nav = [
  { label: "What We Build", href: "#sectors" },
  { label: "Our Work", href: "#projects" },
  { label: "How We Work", href: "#process" },
  { label: "Ongoing", href: "#ongoing" },
  { label: "About Us", href: "#legacy" },
  { label: "Contact", href: "#contact" },
];

/* Counters under the hero. Keep to four - more dilutes trust. */
export const stats = [
  { value: 38, suffix: "+", label: "Years in construction", sub: "Since 1987" },
  { value: 240, suffix: "+", label: "Projects delivered", sub: "Across Tamil Nadu & Kerala" },
  { value: 9.4, suffix: "M", label: "Sq. ft. built", sub: "Residential & institutional" },
  { value: 100, suffix: "%", label: "On-schedule handover", sub: "Last 5 years" },
];

export const sectors = [
  {
    id: "commercial",
    index: "01",
    title: "Commercial Buildings",
    blurb:
      "Office blocks, showrooms and retail complexes built for footfall, services load and three decades of wear.",
    points: ["Shell & core to fit-out", "Basement & podium parking", "Fire and NBC compliance"],
    icon: "Building2",
  },
  {
    id: "hospitals",
    index: "02",
    title: "Hospitals & Clinics",
    blurb:
      "Healthcare builds where airflow, infection control and uninterrupted services decide the drawing, not the other way round.",
    points: ["NABH-ready layouts", "Modular OT & ICU shells", "Medical gas and HVAC coordination"],
    icon: "HeartPulse",
  },
  {
    id: "schools",
    index: "03",
    title: "Schools & Colleges",
    blurb:
      "Classrooms, labs, hostels and auditoria delivered inside the academic calendar — handover before the term begins.",
    points: ["Vacation-window scheduling", "Daylight-first classrooms", "Play and assembly areas"],
    icon: "GraduationCap",
  },
  {
    id: "homes",
    index: "04",
    title: "Individual Homes",
    blurb:
      "Independent houses built on your own land, to your family's vaastu and your own drawings — or ours.",
    points: ["Vaastu-aligned planning", "Turnkey or labour contract", "Transparent stage billing"],
    icon: "Home",
  },
  {
    id: "apartments",
    index: "05",
    title: "Apartments",
    blurb:
      "RERA-registered gated apartments with clear title, honest carpet area and amenities that are actually finished at handover.",
    points: ["Clear title & RERA registered", "Carpet area stated upfront", "Bank-approved for home loans"],
    icon: "Building",
  },
];

export const projects = [
  {
    title: "Amirtha Multi-Speciality Hospital",
    category: "Hospitals",
    location: "Peelamedu, Coimbatore",
    year: "2024",
    scale: "1,80,000 sq. ft. · 240 beds",
    description:
      "A six-floor multi-speciality block delivered in 22 months, with four modular operation theatres and a 40-bed critical care wing handed over fully commissioned.",
    featured: true,
    image: "/images/project-01.jpg",
  },
  {
    title: "Vetri Vidhyalaya Senior Secondary",
    category: "Schools",
    location: "Tiruppur",
    year: "2023",
    scale: "96,000 sq. ft. · 48 classrooms",
    description:
      "Campus built across two summer vacations so not a single academic day was lost, including a 700-seat auditorium and three science laboratories.",
    featured: false,
  },
  {
    title: "Srivatsa Brindavan",
    category: "Apartments",
    location: "Vadavalli, Coimbatore",
    year: "2025",
    scale: "128 flats · 2 & 3 BHK",
    description:
      "A RERA-registered gated community of four towers, handed over four months ahead of the committed date with the clubhouse and landscaping complete.",
    featured: true,
    image: "/images/project-03.jpg",
  },
  {
    title: "Thillai Trade Centre",
    category: "Commercial",
    location: "Avinashi Road, Coimbatore",
    year: "2024",
    scale: "2,20,000 sq. ft. · 9 floors",
    description:
      "A Grade-A office tower with two basement levels of parking, a double-height granite lobby and services designed for 1,800 occupants.",
    featured: true,
    image: "/images/project-02.jpg",
  },
  {
    title: "Residence for Dr. Ramachandran",
    category: "Homes",
    location: "RS Puram, Coimbatore",
    year: "2023",
    scale: "6,400 sq. ft. · 4 BHK",
    description:
      "A traditional courtyard home on an 8-ground plot, built around a central mutram with Athangudi tile flooring and a teak-column verandah.",
    featured: false,
  },
];

export const process = [
  {
    step: "01",
    title: "We sit down with you",
    body: "At your site or our office. We listen to the requirement, the budget and the date you need it by — before we talk about drawings.",
  },
  {
    step: "02",
    title: "Soil, survey and feasibility",
    body: "Soil testing, land survey and a frank feasibility note. If a plot or a budget will not work, we say so at this stage, not after booking.",
  },
  {
    step: "03",
    title: "Drawings and approvals",
    body: "Architectural, structural and MEP drawings, plus DTCP / CMDA / local body approvals filed and followed up by our own liaison team.",
  },
  {
    step: "04",
    title: "A written estimate you can hold",
    body: "An itemised, stage-wise estimate with brand names for every material. No lump sums, no 'as per market rate' lines.",
  },
  {
    step: "05",
    title: "Construction, with weekly photographs",
    body: "Our site engineer sends you dated photographs every week on WhatsApp. You are welcome at the site any working day without an appointment.",
  },
  {
    step: "06",
    title: "Handover and after that",
    body: "Snag list cleared before you take the key, all approval documents handed over in one file, and a written defect-liability cover.",
  },
];

export const differentiators = [
  {
    icon: "ShieldCheck",
    title: "Three generations, one family",
    body: "The same family has signed every contract since 1987. The person who quotes your job is the person answerable for it.",
  },
  {
    icon: "FileCheck2",
    title: "Every approval in writing",
    body: "RERA, DTCP, CMDA, fire NOC and completion certificates — filed by our own team and handed to you in one bound file.",
  },
  {
    icon: "IndianRupee",
    title: "No hidden escalation",
    body: "The estimate you sign is the amount you pay. Any variation is quoted and approved by you in writing before work begins.",
  },
  {
    icon: "HardHat",
    title: "Our own site team",
    body: "Engineers, supervisors and masons on our own rolls — not a chain of sub-contractors you have never met.",
  },
  {
    icon: "CalendarCheck",
    title: "Dates we actually keep",
    body: "Every project in the last five years handed over on or before the committed date. We will show you the handover letters.",
  },
  {
    icon: "Wrench",
    title: "We answer the phone after handover",
    body: "A written defect-liability period, and a service number that still works five years later.",
  },
];

export const ongoing = [
  {
    title: "Srivatsa Anandam",
    type: "Apartments · 84 flats",
    location: "Saravanampatti, Coimbatore",
    progress: 72,
    status: "Finishing works in progress",
    handover: "Handover: Aug 2027",
  },
  {
    title: "KMG Institute of Nursing",
    type: "Educational · 64,000 sq. ft.",
    location: "Pollachi",
    progress: 45,
    status: "Superstructure, 4th floor slab",
    handover: "Handover: Mar 2028",
  },
  {
    title: "Lakshmi Diagnostics Centre",
    type: "Healthcare · 38,000 sq. ft.",
    location: "Mettupalayam Road, Coimbatore",
    progress: 28,
    status: "Foundation and basement raft",
    handover: "Handover: Dec 2027",
  },
];

export const testimonials = [
  {
    quote:
      "We had planned for the new block to be ready by June and were fully prepared for it to slip. They handed it over in the third week of May. In thirty years of running this hospital I have not had that happen before.",
    name: "Dr. S. Amirtharaj",
    role: "Managing Director, Amirtha Multi-Speciality Hospital",
    place: "Coimbatore",
  },
  {
    quote:
      "What convinced my father was that they put every material brand in writing in the estimate. He has built four buildings in his life and he said this was the first honest quotation he had seen.",
    name: "Karthikeyan R.",
    role: "Home owner, RS Puram",
    place: "Coimbatore",
  },
  {
    quote:
      "They worked only during the vacation months so our classes were never disturbed, and the dust sheeting was taken seriously. The correspondent and the parents both noticed.",
    name: "Mrs. Vasanthi Natarajan",
    role: "Principal, Vetri Vidhyalaya",
    place: "Tiruppur",
  },
  {
    quote:
      "I bought the flat sitting in Dubai. Every Saturday I got photographs of my own floor on WhatsApp with the date on them. I never once had to chase anybody.",
    name: "Mohammed Rafi",
    role: "Owner, Srivatsa Brindavan",
    place: "Dubai / Coimbatore",
  },
];

export const credentials = [
  "RERA Registered",
  "CREDAI Member",
  "ISO 9001:2015",
  "Builders Association of India",
  "DTCP Approved",
  "Green Building Council",
  "L&T Concrete Partner",
  "Bank Approved — SBI · HDFC · LIC HFL",
];
