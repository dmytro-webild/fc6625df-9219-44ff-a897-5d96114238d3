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
    title: "Dr Siyabonga Mavuso - Emergency Clinical Lead",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256520-71llf7tf.jpg",
    alt: "Dr Siyabonga Mavuso Lead Emergency Physician Netcare N17",
    caption: "Senior Emergency Physician leading trauma triage and doctor governance at Netcare N17 Hospital Springs.",
    location: "Netcare N17 Springs",
  },
  {
    id: "team-2",
    title: "Dr Tyler McKee - Resuscitation & High-Acuity Specialist",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404633-66wr7dys.jpg",
    alt: "Dr Tyler McKee Emergency Physician Netcare Pretoria East",
    caption: "Clinical Lead overseeing resuscitation bays and cardiology emergency integration at Netcare Pretoria East Hospital.",
    location: "Netcare Pretoria East",
  },
  {
    id: "team-3",
    title: "Dr Therese Van Graan - Clinical Audit & Education Lead",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg",
    alt: "Dr Therese Van Graan Head of Quality Audit Netcare Kroon",
    caption: "Directing continuous clinical quality audits, paediatric triage protocols, and regional doctor training.",
    location: "Netcare Kroon Hospital",
  },
  {
    id: "team-4",
    title: "Nomvula Dlamini - Practice & IOD Administrative Lead",
    category: "team",
    categoryLabel: "Team Portraits",
    src: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256520-71llf7tf.jpg",
    alt: "Nomvula Dlamini Senior Practice Coordinator PMCG",
    caption: "Coordinating statutory Injury on Duty (COIDA) W.Cl.2 compliance and hospital administration services.",
    location: "PMCG Central Administration",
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
