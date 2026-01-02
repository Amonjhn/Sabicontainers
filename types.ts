
export enum Page {
  Home = 'home',
  About = 'about',
  Services = 'services',
  Projects = 'projects',
  Responsibility = 'responsibility',
  Contact = 'contact'
}

export interface Project {
  id: string;
  title: string;
  category: string;
  type: string;
  description: string;
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}
