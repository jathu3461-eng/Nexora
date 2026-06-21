export const users = [
  {
    id: 'u1',
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123', // plain for mock
    role: 'student',
  },
  {
    id: 'u2',
    name: 'Business Owner',
    email: 'business@example.com',
    password: 'bizpass',
    role: 'business',
  },
];

export const categories = [
  { id: 'tech', name: 'Technology', image: 'https://picsum.photos/200/200?random=tech' },
  { id: 'design', name: 'Design', image: 'https://picsum.photos/200/200?random=design' },
  { id: 'marketing', name: 'Marketing', image: 'https://picsum.photos/200/200?random=marketing' },
  { id: 'startup', name: 'Startups', image: 'https://picsum.photos/200/200?random=startup' },
  { id: 'freelance', name: 'Freelance Gigs', image: 'https://picsum.photos/200/200?random=freelance' },
];

export const jobs = [
  { id: 'j1', title: 'Frontend Developer', category: 'tech', company: 'Acme Corp' },
  { id: 'j2', title: 'UI/UX Designer', category: 'design', company: 'DesignHub' },
  // add more mock jobs as needed
];

export const businesses = [
  { id: 'b1', name: 'Acme Corp', category: 'tech' },
  { id: 'b2', name: 'DesignHub', category: 'design' },
];
