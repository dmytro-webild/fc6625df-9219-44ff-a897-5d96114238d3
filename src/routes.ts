export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/units', label: 'Our Units', pageFile: 'UnitsPage' },
  { path: '/governance', label: 'Clinical Governance', pageFile: 'GovernancePage' },
  { path: '/education', label: 'Education & Careers', pageFile: 'EducationPage' },
  { path: '/employers', label: 'Employers & IOD', pageFile: 'EmployersPage' },
];
