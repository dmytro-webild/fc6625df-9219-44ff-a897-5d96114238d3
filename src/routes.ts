export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About & Leadership', pageFile: 'AboutPage' },
  { path: '/locations', label: 'Locations & Access', pageFile: 'LocationsPage' },
  { path: '/units', label: 'Our Units', pageFile: 'UnitsPage' },
  { path: '/governance', label: 'Clinical Governance', pageFile: 'GovernancePage' },
  { path: '/education', label: 'Education & Careers', pageFile: 'EducationPage' },
  { path: '/employers', label: 'Employers & IOD', pageFile: 'EmployersPage' },
  { path: '/community', label: 'Community & CSI', pageFile: 'CommunityPage' },
  { path: '/privacy', label: 'Privacy & POPIA', pageFile: 'PrivacyPage' },
  { path: '/terms', label: 'Terms of Service', pageFile: 'TermsPage' },
  { path: '/cookies', label: 'Cookie Policy', pageFile: 'CookiesPage' },
];
