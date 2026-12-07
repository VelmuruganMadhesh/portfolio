// Single source of truth for all portfolio content.
// Empty string ("") = not set yet; the UI shows a disabled placeholder.

export const isSet = (v: string) => v.trim() !== ''

export const profile = {
  name: 'Velmurugan Madhesh',
  initials: 'VM',
  headline: 'Software Developer | C# | .NET | WPF | React',
  tagline: 'Building Reliable Desktop Applications and Modern Web Solutions.',
  intro:
    'I build Windows desktop applications with C#, WPF and .NET, and modern web applications with React and REST APIs. I am looking for .NET Developer and .NET Full Stack Developer roles.',
  availability: 'Available for immediate joining',
  about:
    'I am a B.Tech Information Technology graduate with hands-on software development experience at Aroopa Technologies Private Limited. My experience includes developing Windows desktop applications using C#, WPF, XAML and .NET Framework. I have also worked with React, JavaScript, Node.js, REST APIs and databases. I enjoy solving technical problems and building reliable, user-friendly applications.',
}

export const contact = {
  email: 'your.email@example.com', // placeholder: replace
  linkedin: '', // e.g. https://www.linkedin.com/in/<your-handle>
  github: '', // e.g. https://github.com/<your-handle>
  location: 'Chennai, Tamil Nadu, India',
}

export const resumePath: string = import.meta.env.VITE_RESUME_PATH || '/resume.pdf'
export const formEndpoint: string = import.meta.env.VITE_FORM_ENDPOINT || ''

export const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Resume', 'Contact']

export const skillGroups = [
  { title: 'Programming', items: ['C#', 'JavaScript', 'Python'] },
  { title: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'Backend', items: ['.NET Framework', 'ASP.NET Core', 'REST APIs', 'Node.js', 'FastAPI'] },
  { title: 'Desktop Development', items: ['WPF', 'XAML', 'Windows Desktop Applications'] },
  { title: 'Database', items: ['MongoDB', 'MySQL'] },
  { title: 'Tools and Technologies', items: ['Visual Studio', 'Git and GitHub', 'OpenCV', 'ONNX Runtime'] },
]

export const roles = [
  {
    title: 'Software Developer',
    company: 'Aroopa Technologies Private Limited',
    period: 'September 2026 – Present',
    points: [
      'Developing PTLabel desktop image and video annotation software.',
      'Working with C#, WPF, XAML and .NET Framework.',
      'Implementing annotation classes and bounding-box operations.',
      'Working with video-frame handling and annotation workflows.',
      'Debugging and improving application usability.',
      'Integrating OpenCV and ONNX object-detection functionality.',
    ],
  },
  {
    title: 'Software Developer Intern',
    company: 'Aroopa Technologies Private Limited',
    period: 'March 2026 – August 2026',
    points: [
      'Supported desktop application development.',
      'Worked with C#, WPF, XAML and .NET Framework.',
      'Participated in debugging, testing and feature improvements.',
    ],
  },
]

export interface Project {
  title: string
  description: string
  tech: string[]
  github: string
  demo: string
}

export const projects: Project[] = [
  {
    title: 'PTLabel – Image and Video Annotation Tool',
    description:
      'A desktop application designed for image and video annotation, including bounding-box operations, label management, video-frame handling and assisted auto-labeling.',
    tech: ['C#', 'WPF', 'XAML', '.NET Framework', 'OpenCV', 'ONNX Runtime'],
    github: '',
    demo: '',
  },
  {
    title: 'Multilingual Voice-Enabled Banking Support Bot',
    description:
      'A multilingual voice-based banking support assistant supporting Tamil and Hindi. It uses speech recognition, language-model processing and text-to-speech to improve accessibility.',
    tech: ['Python', 'Whisper ASR', 'Hugging Face', 'LangChain', 'FastAPI', 'React', 'MongoDB', 'gTTS'],
    github: '',
    demo: '',
  },
  {
    title: 'Hospital Management and Doctor Availability Booking System',
    description:
      'A web application for managing hospital information and displaying doctor availability for appointment booking.',
    tech: [], // not specified: add technologies here
    github: '',
    demo: '',
  },
]

export const education = [
  {
    title: 'B.Tech – Information Technology',
    school: 'Sri Shanmugha College of Engineering and Technology',
    detail: 'Graduation: 2026',
    score: '83%',
  },
  {
    title: 'Higher Secondary Education',
    school: 'Government Higher Secondary School, Kozhikkalnatham',
    detail: '',
    score: '72.17%',
  },
]
