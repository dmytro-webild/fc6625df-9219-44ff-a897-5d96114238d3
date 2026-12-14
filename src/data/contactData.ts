export interface LeaderProfile {
  name: string;
  role: string;
  title:
    | "Clinical Manager"
    | "Clinical Lead"
    | "Admin Lead"
    | "Head of Operations"
    | "Human Resource Officer"
    | "Injury on Duty Officer"
    | "Billing Manager"
    | "Collections Officer";
  unit: string;
  unitId: string;
  image: string;
  imageAlt: string;
  bio: string;
}

export interface UnitContactInfo {
  id: string;
  name: string;
  region: string;
  address: string;
  phoneMain: string;
  phoneMainTel: string;
  phoneCasualty: string;
  phoneCasualtyTel: string;
  emergencyHours: string;
  leadDoctor: string;
  clinicalLead: LeaderProfile;
  adminLead: LeaderProfile;
  entranceInfo: string;
  directionsUrl: string;
  image: string;
  imageAlt: string;
  capabilities: string[];
}

export const GENERAL_CONTACT_EMAIL = "Cordelia@casualtygroup.co.za";

export const LEADERSHIP_PROFILES: LeaderProfile[] = [
  // 1. Clinical Managers (Clinical Leads - Placed First)
  {
    name: "Dr Collet Nyamande",
    role: "N17 Unit Clinical Manager",
    title: "Clinical Manager",
    unit: "Netcare N17 Hospital (Springs)",
    unitId: "n17",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797246630061-wny02lx1.jpg",
    imageAlt: "Dr Collet Nyamande - N17 Unit Clinical Manager",
    bio: "Oversees acute emergency clinical care, trauma triage standards, and physician management at Netcare N17 Hospital.",
  },
  {
    name: "Dr Michael Boshoff",
    role: "N17 Unit Clinical Manager",
    title: "Clinical Manager",
    unit: "Netcare N17 Hospital (Springs)",
    unitId: "n17",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797246630063-kcapidvp.jpg",
    imageAlt: "Dr Michael Boshoff - Clinical Manager",
    bio: "Directs emergency resuscitation protocols, high-acuity trauma oversight, and specialist clinical integration.",
  },
  {
    name: "Dr Sinethemba Mqadi",
    role: "Kroon Unit Clinical Manager",
    title: "Clinical Manager",
    unit: "Netcare Kroon Hospital (Kroonstad)",
    unitId: "kroonstad",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796979520234-qf2mowmd.jpg",
    imageAlt: "Dr Sinethemba Mqadi - Kroon Unit Clinical Manager",
    bio: "Leads regional emergency casualty services, clinical quality audits, and emergency care pathways at Netcare Kroon Hospital.",
  },

  // 2. Admin Leads (Placed Underneath Clinical Managers)
  {
    name: "Jabu Mvubu",
    role: "N17 Admin Lead",
    title: "Admin Lead",
    unit: "Netcare N17 Hospital (Springs)",
    unitId: "n17",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797245125350-qqcfveix.jpg",
    imageAlt: "Jabu Mvubu - Admin Lead N17",
    bio: "Manages emergency department administration, patient reception workflows, and COIDA/IOD employer reporting at Netcare N17.",
  },
  {
    name: "Johannes Van Rensburg",
    role: "Pretoria East Admin Lead",
    title: "Admin Lead",
    unit: "Netcare Pretoria East Hospital",
    unitId: "pretoria-east",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797245125349-uhze1dsa.jpg",
    imageAlt: "Johannes Van Rensburg - Admin Lead Pretoria East",
    bio: "Coordinates casualty practice operations, hospital management liaison, and patient care logistics at Netcare Pretoria East.",
  },
  {
    name: "Katlego Mothakgodi",
    role: "Kroon Admin Lead",
    title: "Admin Lead",
    unit: "Netcare Kroon Hospital (Kroonstad)",
    unitId: "kroonstad",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797246630064-vbeh32xj.jpg",
    imageAlt: "Katlego Mothakgodi - Kroon Admin Lead",
    bio: "Directs administrative reception, patient relations, and healthcare compliance documentation at Netcare Kroon Hospital.",
  },

  // 3. Management & HR
  {
    name: "Cordelia Sutton",
    role: "Head of Operations",
    title: "Head of Operations",
    unit: "PMCG Executive Management",
    unitId: "management",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797246630064-tpe9ou04.jpg",
    imageAlt: "Cordelia Sutton - Head of Operations",
    bio: "Directs group-wide casualty practice operations, strategic hospital partner relations, and operational governance across all PMCG emergency units.",
  },
  {
    name: "Sihle Sixaso",
    role: "Human Resource Officer",
    title: "Human Resource Officer",
    unit: "PMCG Human Resources",
    unitId: "management",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797246630065-1o91oc55.jpg",
    imageAlt: "Sihle Sixaso - Human Resource Officer",
    bio: "Oversees healthcare personnel recruitment, practitioner HPCSA compliance, staff welfare, and human resource management across all units.",
  },

  // 4. Specialist Practice & Billing Officers
  {
    name: "Christa Snyman",
    role: "Injury on Duty Officer",
    title: "Injury on Duty Officer",
    unit: "PMCG Practice Group",
    unitId: "employers",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797245125347-jjbz3v1c.jpg",
    imageAlt: "Christa Snyman - Injury on Duty Officer",
    bio: "Oversees injury-on-duty (IOD) statutory claims, W.Cl.2 employer reporting, and Compensation Commissioner compliance across PMCG emergency departments.",
  },
  {
    name: "Rhulani Nkosi",
    role: "Billing Manager Pretoria East",
    title: "Billing Manager",
    unit: "Netcare Pretoria East Hospital",
    unitId: "pretoria-east",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797245125351-774l1gz0.jpg",
    imageAlt: "Rhulani Nkosi - Billing Manager Pretoria East",
    bio: "Directs medical aid billing, practice tariff management, and patient account administration for Netcare Pretoria East emergency department.",
  },
  {
    name: "Tswelopele Kgasi",
    role: "Collections Officer Pretoria East",
    title: "Collections Officer",
    unit: "Netcare Pretoria East Hospital",
    unitId: "pretoria-east",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797245125353-84373fu2.jpg",
    imageAlt: "Tswelopele Kgasi - Collections Officer Pretoria East",
    bio: "Handles administrative collections, healthcare claims reconciliation, and patient account queries at Netcare Pretoria East.",
  },
];

export const HOSPITAL_UNITS: UnitContactInfo[] = [
  {
    id: "n17",
    name: "Netcare N17 Hospital",
    region: "Springs, East Rand, Gauteng",
    address: "Tonk Meter Drive, Selection Park, Springs, 1559",
    phoneMain: "011 365 1555",
    phoneMainTel: "+27113651555",
    phoneCasualty: "",
    phoneCasualtyTel: "",
    emergencyHours: "24 Hours / 365 Days",
    leadDoctor: "Dr Collet Nyamande",
    clinicalLead: LEADERSHIP_PROFILES[0],
    adminLead: LEADERSHIP_PROFILES[1],
    entranceInfo:
      "Primary Emergency Casualty Entrance via Tonk Meter Drive main gate. Direct ambulance transfer bay and dedicated emergency patient parking.",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Netcare+N17+Hospital+Tonk+Meter+Drive+Springs",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928137611-fuec050j.jpg",
    imageAlt: "Netcare N17 Hospital Casualty Department Springs",
    capabilities: [
      "24/7 Level-1 Acute Trauma Triage",
      "Dedicated Emergency Doctor Staffing",
      "Ambulance Direct Transfer Bay",
      "On-site Diagnostic X-Ray & CT Imaging",
      "Statutory IOD / COIDA Processing",
    ],
  },
  {
    id: "pretoria-east",
    name: "Netcare Pretoria East Hospital",
    region: "Pretoria, Gauteng",
    address: "Cnr Garsfontein Rd & Netcare Rd, Moreleta Park, Pretoria, 0044",
    phoneMain: "",
    phoneMainTel: "",
    phoneCasualty: "",
    phoneCasualtyTel: "",
    emergencyHours: "24 Hours / 365 Days",
    leadDoctor: "Dr Michael Boshoff",
    clinicalLead: LEADERSHIP_PROFILES[2],
    adminLead: LEADERSHIP_PROFILES[3],
    entranceInfo:
      "Emergency Casualty Entrance located on Netcare Road. Dedicated triage bay, rapid cardiac stabilization suite, and visitor parking.",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Netcare+Pretoria+East+Hospital+Moreleta+Park+Pretoria",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928136171-skt9k2u3.jpg",
    imageAlt: "Netcare Pretoria East Hospital Emergency Department",
    capabilities: [
      "High-Acuity Emergency Casualty Unit",
      "Advanced Resuscitation Suites",
      "Cardiovascular & Specialist On-Call Integration",
      "Continuous Quality & Audit Monitoring",
      "Dedicated Pediatric Triage Bay",
    ],
  },
  {
    id: "kroonstad",
    name: "Netcare Kroon Hospital",
    region: "Kroonstad, Free State",
    address: "1 Du Plessis Street, Kroonstad, 9499",
    phoneMain: "",
    phoneMainTel: "",
    phoneCasualty: "",
    phoneCasualtyTel: "",
    emergencyHours: "24 Hours / 365 Days",
    leadDoctor: "Dr Sinethemba Mqadi",
    clinicalLead: LEADERSHIP_PROFILES[4],
    adminLead: LEADERSHIP_PROFILES[5],
    entranceInfo:
      "Main entrance on 1 Du Plessis Street. 24/7 Regional trauma triage, outpatient care desk, and emergency ambulance reception.",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Netcare+Kroon+Hospital+1+Du+Plessis+Street+Kroonstad",
    image:
      "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928134650-59ad6ns1.jpg",
    imageAlt: "Netcare Kroon Hospital Casualty Department Kroonstad",
    capabilities: [
      "24/7 Regional Emergency Casualty Care",
      "Full General Practice & Emergency Doctor Staffing",
      "Workplace & IOD Injury Triage",
      "Rural Clinic Transfer Protocol",
      "Community Outreach & Emergency Support",
    ],
  },
];
