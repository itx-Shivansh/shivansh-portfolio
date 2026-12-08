export interface Identity {
  name: string
  role: string
  tagline: string
  positioningStatement: string
  status: {
    location: string
    availability: string
  }
  ctas: {
    primary: string
    resume: string
  }
  roles: string[]
  toneWords: string[]
}

export const identity: Identity = {
  name: 'Shivansh Raj',
  role: 'Software Engineer & AI Developer',
  tagline: 'Building intelligent software solutions for real-world impact.',
  positioningStatement:
    'Engineering student at Delhi Technological University (DTU) passionate about building intelligent software, AI-powered applications, and immersive digital experiences that solve real-world problems.',
  status: {
    location: 'Delhi, India',
    availability: 'Available for opportunities',
  },
  ctas: {
    primary: 'Get in touch',
    resume: 'Resume',
  },
  roles: [
    'AI Developer',
    'Software Engineer',
    'Full-Stack Developer',
    'Automation Builder',
  ],
  toneWords: ['Cinematic', 'Futuristic', 'Minimal', 'Premium', 'Intelligent'],
}
