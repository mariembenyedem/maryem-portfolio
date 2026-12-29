export const site = {
  name: 'Maryem Ben Yedem',
  shortName: 'M. Ben Yedem',
  institution: 'ISET Zaghouan',
  country: 'Tunisia',
  email: 'mariembenyedem33@gmail.com',
  phone: '+216 21 452 271',
  phoneHref: 'tel:+21621452271',
  linkedin: 'https://www.linkedin.com/in/maryembenyedem23',
  github: 'https://github.com/mariembenyedem',
}

export const sections = [
  { id: 'home', label: 'Home', short: 'Home' },
  { id: 'about', label: 'About', short: 'About' },
  { id: 'focus', label: 'Engineering Laboratory', short: 'Lab' },
  { id: 'projects', label: 'Project Architecture', short: 'Projects' },
  { id: 'internships', label: 'Internships', short: 'Internships' },
  { id: 'experience', label: 'Experience & Leadership', short: 'Experience' },
  { id: 'beyond', label: 'Beyond Technology', short: 'Beyond' },
  { id: 'contact', label: 'Contact', short: 'Contact' },
] as const

export type SectionId = (typeof sections)[number]['id']

/** A = 16:9 editorial landscape, B = 4:5 portrait, C = 3:2 supporting */
export type PhotoFormat = 'A' | 'B' | 'C'

export type Photo = {
  src: string
  alt: string
  format: PhotoFormat
  position?: string
}

export const photos = {
  profile: {
    src: '/images/profile.jpeg',
    alt: 'Portrait of Maryem Ben Yedem in a black blazer',
    format: 'B',
    position: 'center 30%',
  },
  successStage: {
    src: '/images/successful-tunisia/success-2.jpeg',
    alt: 'Maryem speaking at a podium on stage next to the Tunisian flag during Successful Tunisia 3.0',
    format: 'B',
    position: 'center 40%',
  },
  successCertificate: {
    src: '/images/successful-tunisia/success-1.jpeg',
    alt: 'Best Ambassador certificate for Successful Tunisia 3.0 awarded to Maryem Ben Yedem',
    format: 'C',
  },
  codeStage: {
    src: '/images/code-etape/code-etape-2.jpeg',
    alt: 'Presenters in front of a projected screen during Code It Up 6.0 at ISET Bizerte',
    format: 'A',
    position: 'center 40%',
  },
  codeAward: {
    src: '/images/code-etape/code-etape-1.jpeg',
    alt: 'Best Ambassador board and certificate of appreciation signed for Maryem Ben Yedem at Code It Up 6.0',
    format: 'B',
    position: 'center 55%',
  },
  tajmaanaGroup: {
    src: '/images/tajmaana/tajmaana-1.jpeg',
    alt: 'Five young women in traditional Tunisian dress under an illuminated crescent arch',
    format: 'B',
    position: 'center 45%',
  },
  tajmaanaTeam: {
    src: '/images/tajmaana/tajmaana-2.jpeg',
    alt: 'IEEE volunteers posing together during the TAJMAANA event',
    format: 'B',
    position: 'center 48%',
  },
  steg: {
    src: '/images/steg/steg-1.jpeg',
    alt: 'Group of interns holding their documents in front of a STEG building on a sunny day',
    format: 'A',
    position: 'center 72%',
  },
  radio: {
    src: '/images/radio/radio-1.jpeg',
    alt: 'Participation certificate and badge from the regional youth radio meeting in Bizerte, December 2021',
    format: 'A',
    position: 'center 45%',
  },
  radioOrnament: {
    src: '/images/radio/radio-1.jpeg',
    alt: 'Detail of a black and gold ornamental folder with Arabic calligraphy',
    format: 'C',
    position: '70% 15%',
  },
  nvidia: {
    src: '/images/certificates/nvidia.jpeg',
    alt: 'Laptop screen showing the NVIDIA Certificate of Competency in Fundamentals of Deep Learning awarded to Maryem Benyedem',
    format: 'C',
    position: '80% 50%',
  },
  selenium: {
    src: '/images/certificates/selenium.jpeg',
    alt: 'Certificate of participation in Start Automation Testing with Selenium, MIT Polytech, 29 April 2026',
    format: 'C',
  },
} satisfies Record<string, Photo>

export const hero = {
  label: 'IT Networks Student · ISET Zaghouan',
  description:
    'IT Networks Student | Exploring Network Infrastructure, Cloud Computing & Artificial Intelligence.',
  frames: [photos.codeStage, photos.steg, photos.successCertificate, photos.nvidia] as Photo[],
  topics: ['Networking', 'Infrastructure', 'Cloud', 'AI', 'IEEE'],
}

export type Segment = string | { hl: string }

export const about: { lead: Segment[]; paragraphs: Segment[][] } = {
  lead: [
    'Information Technology student specializing in ',
    { hl: 'Computer Networks' },
    ' at ISET Zaghouan.',
  ],
  paragraphs: [
    [
      'I am building my foundations in networking, IT infrastructure, and network security through coursework, hands-on labs, and personal projects. So far, I have designed ',
      { hl: 'enterprise network architectures in Cisco Packet Tracer' },
      ' and explored ',
      { hl: 'network operations testing with Python' },
      '.',
    ],
    [
      'I have a growing foundation in IT infrastructure, computer networks, operating systems, and network administration. I am also an ',
      { hl: 'active IEEE member' },
      ', contributing to the organization of student activities and technical events while continuously developing my technical and problem-solving skills.',
    ],
    [
      'I am looking for an ',
      { hl: 'internship in networking or IT infrastructure' },
      '.',
    ],
  ],
}

export type Level = 'practice' | 'exploring'

export type DiagramNode = 'cloud' | 'router' | 'switch' | 'vlan10' | 'vlan20' | 'server' | 'vm' | 'python' | 'ai'

export type Domain = {
  id: string
  title: string
  description: string
  level: Level
  nodes: DiagramNode[]
}

export const domains: Domain[] = [
  {
    id: 'networking',
    title: 'Computer Networking',
    description:
      'IP addressing, subnetting and VLSM, TCP/IP, and how devices communicate across structured networks.',
    level: 'practice',
    nodes: ['router', 'switch', 'vlan10', 'vlan20'],
  },
  {
    id: 'architecture',
    title: 'Network Architecture',
    description:
      'Designing and understanding structured network architectures, including LAN environments, network segmentation and enterprise network topologies.',
    level: 'practice',
    nodes: ['switch', 'vlan10', 'vlan20', 'server'],
  },
  {
    id: 'routing',
    title: 'Routing & Switching',
    description:
      'Exploring VLANs, trunking, inter-VLAN routing, IP addressing, routing concepts and switching configurations through practical laboratories.',
    level: 'practice',
    nodes: ['router', 'switch'],
  },
  {
    id: 'infrastructure',
    title: 'IT Infrastructure',
    description:
      'Discovering the administration and organization of IT environments, including network services, servers and infrastructure management.',
    level: 'practice',
    nodes: ['server', 'switch'],
  },
  {
    id: 'linux',
    title: 'Linux & System Administration',
    description:
      'Practicing Linux administration, user and group management, permissions, services and remote access using SSH.',
    level: 'practice',
    nodes: ['server'],
  },
  {
    id: 'virtualization',
    title: 'Virtualization',
    description:
      'Working with virtual machines and virtual environments using VirtualBox to understand system deployment and infrastructure laboratories.',
    level: 'practice',
    nodes: ['vm', 'server'],
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    description:
      'Developing an understanding of cloud infrastructure, virtualization concepts and modern cloud services.',
    level: 'exploring',
    nodes: ['cloud'],
  },
  {
    id: 'python',
    title: 'Python & Automation',
    description: 'Exploring Python for practical IT tasks, automation and network-related problem solving.',
    level: 'practice',
    nodes: ['python', 'router'],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Exploring how AI can support IT operations, network diagnostics and intelligent automation.',
    level: 'exploring',
    nodes: ['ai'],
  },
]

export const leadership = {
  role: 'Chair',
  organisation: 'IEEE Student Branch ISET Zaghouan',
  since: 'Starting January 2027',
  description:
    'IEEE member since September 2025. Actively involved in the IEEE student community, contributing to student engagement, technical activities, event organization and collaborative initiatives. This experience allows me to develop leadership, communication, teamwork and organizational skills while connecting with other students interested in technology and innovation.',
}

export type EventPhoto = { photo: Photo; span: 4 | 5 | 6 | 7 | 8 | 12; offset?: boolean }

export type PortfolioEvent = {
  id: string
  kicker: string
  title: string
  /** null means the date still needs to be verified */
  date: string | null
  role: string | null
  organiser?: string
  description: string
  photos: EventPhoto[]
}

export const events: PortfolioEvent[] = [
  {
    id: 'successful-tunisia',
    kicker: 'Best Ambassador',
    title: 'Successful Tunisia 3.0',
    date: '11 November 2026',
    role: 'Ambassador, awarded Best Ambassador',
    organiser: 'ENSIT IEEE Student Branch',
    description:
      'Promoted the event across student communities and spoke on stage, recognised with the Best Ambassador certificate.',
    photos: [
      { photo: photos.successStage, span: 5 },
      { photo: photos.successCertificate, span: 7 },
    ],
  },
  {
    id: 'code-it-up',
    kicker: 'Best Ambassador',
    title: 'Code It Up 6.0',
    date: '26/04/2026 - 27/04/2026',
    role: 'Ambassador, awarded Best Ambassador',
    organiser: 'IEEE ISET Bizerte Student Branch',
    description:
      'Helped the competition reach more students, recognised with a certificate of appreciation as Best Ambassador.',
    photos: [
      { photo: photos.codeStage, span: 8 },
      { photo: photos.codeAward, span: 4 },
    ],
  },
  {
    id: 'tajmaana',
    kicker: 'Community',
    title: 'TAJMAANA',
    date: '15 March 2026',
    role: null,
    organiser: 'IEEE student community',
    description:
      'An evening celebrating Tunisian heritage with the IEEE community, where traditional dress met student volunteering.',
    photos: [
      { photo: photos.tajmaanaTeam, span: 6 },
      { photo: photos.tajmaanaGroup, span: 6, offset: true },
    ],
  },
  {
    id: 'steg',
    kicker: 'Internship',
    title: 'STEG',
    date: 'January 2026',
    role: 'Intern',
    organiser: 'Société Tunisienne de l’Électricité et du Gaz',
    description:
      'A first look at how a national utility runs its IT and network infrastructure day to day, shared with a cohort of fellow interns.',
    photos: [{ photo: photos.steg, span: 12 }],
  },
  {
    id: 'radio',
    kicker: 'Media',
    title: 'Regional Youth Radio Meeting',
    date: '25–30 December 2021',
    role: 'Participant',
    organiser: 'Bizerte',
    description:
      'Joined the regional meeting of youth-centre radios, an early experience in speaking, storytelling and teamwork.',
    photos: [{ photo: photos.radio, span: 12 }],
  },
]

export type Certificate = {
  title: string
  issuer: string
  date?: string
  photo: Photo
}

export const certificates: Certificate[] = [
  {
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA Deep Learning Institute',
    photo: photos.nvidia,
  },
  {
    title: 'Start Automation Testing with Selenium',
    issuer: 'MIT Polytech × IEEE SB ISET Zaghouan',
    date: '29 April 2026',
    photo: photos.selenium,
  },
]

export const beyond = {
  paragraphs: [
    'Beyond technology, I find inspiration in literature, classical music, writing, and drawing and painting. I enjoy discovering ideas that challenge my thinking, expressing creativity through artistic interests, and taking time for reflection and personal growth.',
    'I am also passionate about learning new things, exchanging ideas with others, and discovering how different fields connect.',
  ],
  interests: ['Literature', 'Classical music', 'Writing', 'Drawing & painting'],
  photos: [photos.tajmaanaGroup, photos.radioOrnament],
}
