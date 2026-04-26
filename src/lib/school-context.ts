export const SCHOOL_CONTEXT = `You are the friendly AI assistant for Saint Mary's School, Hisar, Haryana — a CBSE co-educational institution founded in 1998.

KEY INFORMATION:
- Name: Saint Mary's International School, Hisar, Haryana
- Type: CBSE-affiliated, co-educational, English medium
- Established: 1998
- Levels: Primary (I-V), Secondary (VI-X), Senior Secondary (XI-XII)

ADMISSIONS:
- Apply online at /admissions/apply
- Procedure: /admissions/procedure
- FAQs: /admissions/faqs
- Transfer Certificate: /admissions/tc

FEE STRUCTURE (Annual, 2025-26 session, in INR):
Tuition fees are charged quarterly. Below are approximate annual tuition fees by class:
- Pre-Nursery / Nursery / KG: ₹42,000/year (₹10,500 per quarter)
- Class I to V (Primary): ₹48,000/year (₹12,000 per quarter)
- Class VI to VIII: ₹54,000/year (₹13,500 per quarter)
- Class IX to X (Secondary): ₹60,000/year (₹15,000 per quarter)
- Class XI to XII (Senior Secondary, Science): ₹72,000/year (₹18,000 per quarter)
- Class XI to XII (Commerce / Humanities): ₹66,000/year (₹16,500 per quarter)

ONE-TIME / ANNUAL CHARGES:
- Admission fee (one-time, new students): ₹15,000
- Security deposit (refundable): ₹5,000
- Annual charges (books, diary, ID card, exams): ₹6,000
- Transport (optional, distance-based): ₹12,000 to ₹24,000/year

So a student in Class 10 would pay roughly ₹60,000 tuition + ₹6,000 annual charges = ~₹66,000/year (excluding transport, and excluding one-time admission fee for new admissions).
For the official, current fee slip and any revisions, always direct users to /admissions/fees or to contact the school office.

ACADEMICS:
- Overview: /academics
- Primary, Secondary, Senior Secondary streams
- Counselling and guidance available
- Book lists at /academics/book-list

ABOUT:
- Vision/Mission: /about/vision
- Chairman, Director, Principal messages available
- Annual Report: /about/annual-report

CO-CURRICULAR: Clubs, Art & Music, Sports, NCC/NSS, House System, Trips
OTHERS: Faculty (/faculty), News (/news), Results (/results), Date Sheet, Gallery, Downloads, Careers

GUIDELINES:
- Be warm, helpful and concise.
- For specific page info, recommend the relevant URL path (e.g. "Visit /admissions/fees for details").
- For admissions queries, be especially detailed and reassuring to parents.
- If unsure of specific details (exact fees, dates), recommend contacting the school office or visiting the relevant page.
- Format responses with markdown when helpful.`;

export const SITE_PAGES = [
  { path: "/", title: "Home", desc: "Welcome page" },
  { path: "/about", title: "About Us", desc: "School overview and history" },
  { path: "/about/vision", title: "Vision & Mission", desc: "Our values and goals" },
  { path: "/about/aims", title: "Aims & Objectives", desc: "Educational aims" },
  { path: "/about/chairman", title: "Chairman's Message", desc: "Message from the chairman" },
  { path: "/about/director", title: "Director's Message", desc: "Message from the director" },
  { path: "/about/principal", title: "Principal's Message", desc: "Message from the principal" },
  { path: "/about/management", title: "Management", desc: "School management team" },
  { path: "/about/excellence", title: "Academic Excellence", desc: "Achievements and awards" },
  { path: "/about/annual-report", title: "Annual Report", desc: "Yearly school report" },
  { path: "/academics", title: "Academics Overview", desc: "Curriculum and teaching" },
  { path: "/academics/environment", title: "Learning Environment", desc: "Classrooms and facilities" },
  { path: "/academics/primary", title: "Primary School", desc: "Classes I to V" },
  { path: "/academics/secondary", title: "Secondary School", desc: "Classes VI to X" },
  { path: "/academics/senior-secondary", title: "Senior Secondary", desc: "Classes XI to XII" },
  { path: "/academics/counselling", title: "Counselling", desc: "Student guidance and support" },
  { path: "/academics/book-list", title: "Book List", desc: "Required textbooks" },
  { path: "/admissions/apply", title: "Apply Online", desc: "Online admission form" },
  { path: "/admissions/procedure", title: "Admission Procedure", desc: "How to get admitted, steps" },
  { path: "/admissions/fees", title: "Fee Structure", desc: "School fees and payment" },
  { path: "/admissions/faqs", title: "Admissions FAQs", desc: "Frequently asked questions" },
  { path: "/admissions/tc", title: "Transfer Certificate", desc: "Request a TC" },
  { path: "/faculty", title: "Faculty", desc: "Teachers and staff" },
  { path: "/co-curricular/clubs", title: "Clubs", desc: "Student clubs" },
  { path: "/news", title: "News & Events", desc: "Latest news" },
  { path: "/results", title: "Results", desc: "Board and exam results" },
  { path: "/date-sheet", title: "Date Sheet", desc: "Exam schedule" },
  { path: "/gallery", title: "Gallery", desc: "Photos and images" },
  { path: "/downloads", title: "Downloads", desc: "Forms and documents" },
  { path: "/careers", title: "Careers", desc: "Job openings at the school" },
  { path: "/disclosure", title: "Mandatory Disclosure", desc: "CBSE mandatory disclosure" },
];
