export interface PhotoItem {
  id: string;
  title: string;
  category: "team" | "facilities" | "cme" | "governance" | "csi";
  categoryLabel: string;
  src: string;
  alt: string;
  caption: string;
  location?: string;
  date?: string;
}

export const PHOTO_COLLECTIONS: PhotoItem[] = [
  // Team Portraits
  {
    id: "team-1",
    title: "Dr Collet Nyamande - Emergency Clinical Lead",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796979520233-glti6kys.jpg",
    alt: "Dr Collet Nyamande Clinical Lead Netcare N17 Springs",
    caption: "Senior Emergency Physician leading trauma triage and doctor governance at Netcare N17 Hospital Springs.",
    location: "Netcare N17 Springs",
  },
  {
    id: "team-2",
    title: "Dr Michael Boshoff - Emergency Clinical Lead",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796979520237-df0p5ofw.jpg",
    alt: "Dr Michael Boshoff Clinical Lead Netcare Pretoria East",
    caption: "Clinical Lead overseeing resuscitation bays and cardiology emergency integration at Netcare Pretoria East Hospital.",
    location: "Netcare Pretoria East",
  },
  {
    id: "team-3",
    title: "Dr Sinethemba Mqadi - Emergency Clinical Lead",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796979520234-qf2mowmd.jpg",
    alt: "Dr Sinethemba Mqadi Clinical Lead Netcare Kroon",
    caption: "Directing emergency casualty care, trauma resuscitation, and regional clinical quality audits at Netcare Kroon Hospital.",
    location: "Netcare Kroon Hospital",
  },
  {
    id: "team-4",
    title: "Jabu Mvubu - Admin Lead N17",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797245125350-qqcfveix.jpg",
    alt: "Jabu Mvubu Admin Lead Netcare N17 Springs",
    caption: "Managing casualty department administration, reception workflows, and statutory COIDA/IOD reporting at Netcare N17.",
    location: "Netcare N17 Springs",
  },
  {
    id: "team-5",
    title: "Johannes Van Rensburg - Admin Lead Pretoria East",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797245125349-uhze1dsa.jpg",
    alt: "Johannes Van Rensburg Admin Lead Netcare Pretoria East",
    caption: "Coordinates casualty practice operations, hospital management liaison, and patient care logistics at Netcare Pretoria East.",
    location: "Netcare Pretoria East",
  },
  {
    id: "team-6",
    title: "Katlego Mothakgodi - Admin Lead Kroon",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796979520238-pzuitsks.jpg",
    alt: "Katlego Mothakgodi Admin Lead Netcare Kroon",
    caption: "Directing administrative operations, patient reception desks, and health authority compliance at Netcare Kroon Hospital.",
    location: "Netcare Kroon Hospital",
  },
  {
    id: "team-7",
    title: "Christa Snyman - Injury on Duty Officer",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797245125347-jjbz3v1c.jpg",
    alt: "Christa Snyman Injury on Duty Officer",
    caption: "Oversees injury-on-duty statutory claims, W.Cl.2 employer reporting, and Compensation Commissioner compliance.",
    location: "PMCG Practice Group",
  },
  {
    id: "team-8",
    title: "Rhulani Nkosi - Billing Manager Pretoria East",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797245125351-774l1gz0.jpg",
    alt: "Rhulani Nkosi Billing Manager Pretoria East",
    caption: "Directs medical aid billing, practice tariff management, and patient account administration for Netcare Pretoria East emergency department.",
    location: "Netcare Pretoria East",
  },
  {
    id: "team-9",
    title: "Tswelopele Kgasi - Collections Officer Pretoria East",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797245125353-84373fu2.jpg",
    alt: "Tswelopele Kgasi Collections Officer Pretoria East",
    caption: "Handles administrative collections, healthcare claims reconciliation, and patient account queries at Netcare Pretoria East.",
    location: "Netcare Pretoria East",
  },

  // Unit Facilities
  {
    id: "fac-1",
    title: "Netcare N17 Emergency Casualty Entrance & Triage Bay",
    category: "facilities",
    categoryLabel: "Unit Facilities",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928137611-fuec050j.jpg",
    alt: "Netcare N17 Hospital Casualty Unit Exterior and Ambulance Bay",
    caption: "State-of-the-art Level-1 acute casualty triage and direct ambulance reception at Netcare N17 Hospital Springs.",
    location: "Springs, Gauteng",
  },
  {
    id: "fac-2",
    title: "Netcare Pretoria East Acute Resuscitation & Cardiac Bay",
    category: "facilities",
    categoryLabel: "Unit Facilities",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928136171-skt9k2u3.jpg",
    alt: "Netcare Pretoria East Hospital Emergency Casualty Suite",
    caption: "High-acuity resuscitation bays, rapid diagnostic imaging, and specialist emergency doctor stations.",
    location: "Moreleta Park, Pretoria",
  },
  {
    id: "fac-3",
    title: "Netcare Kroon Emergency Unit & Regional Transfer Hub",
    category: "facilities",
    categoryLabel: "Unit Facilities",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928134650-59ad6ns1.jpg",
    alt: "Netcare Kroon Hospital Emergency Department Kroonstad",
    caption: "24/7 regional casualty facility serving Kroonstad and broader Free State emergency trauma cases.",
    location: "Kroonstad, Free State",
  },

  // CME / Lecture Events
  {
    id: "cme-1",
    title: "Kroonstad CME Day 2026 - Regional Academic Symposium",
    category: "cme",
    categoryLabel: "CME & Lectures",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404633-66wr7dys.jpg",
    alt: "PMCG Kroonstad CME Day 2026 Presentation at Arcadia Guesthouse",
    caption: "Verified 10 CPD point regional continuing medical education conference held on 24 October 2026 at Arcadia Guesthouse.",
    location: "Arcadia Guesthouse, Kroonstad",
    date: "24 October 2026",
  },
  {
    id: "cme-2",
    title: "Acute Trauma Resuscitation & Airway Simulation Workshop",
    category: "cme",
    categoryLabel: "CME & Lectures",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg",
    alt: "PMCG Interactive Airway & Emergency Skills Simulation Lab",
    caption: "Interactive hands-on clinical workshop reviewing rapid sequence intubation and severe trauma resuscitation.",
    location: "PMCG Clinical Training Suite",
    date: "Monthly Series",
  },

  // M&M Meetings
  {
    id: "gov-1",
    title: "Multidisciplinary Morbidity & Mortality (M&M) Audit Session",
    category: "governance",
    categoryLabel: "M&M Governance",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg",
    alt: "PMCG Doctors and Nursing Managers Participating in M&M Audit Review",
    caption: "De-identified, non-punitive peer review panel reviewing acute casualty clinical care metrics and protocols.",
    location: "Springs & Pretoria Executive Boardrooms",
    date: "Monthly Governance Audit",
  },

  // CSI Projects
  {
    id: "csi-1",
    title: "School Emergency Literacy & Basic First-Aid Outreach",
    category: "csi",
    categoryLabel: "Community CSI",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg",
    alt: "PMCG Emergency Staff Conducting High School Emergency Response Workshop",
    caption: "Educating high school learners on recognizing medical emergencies, performing bystander CPR, and alerting casualty services.",
    location: "East Rand & Pretoria Schools",
  },
  {
    id: "csi-2",
    title: "Community Cardiovascular Screening & Blood Donation Support",
    category: "csi",
    categoryLabel: "Community CSI",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404633-66wr7dys.jpg",
    alt: "PMCG Clinical Team Supporting Public Health Education Drive",
    caption: "Partnering with regional blood services and health centers to provide free blood pressure checks and health literacy guidance.",
    location: "Kroonstad & Springs Regional Hubs",
  },
];
