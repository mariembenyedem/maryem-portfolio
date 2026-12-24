import type { Photo } from '@/lib/content'

export type ProjectStatus = 'Completed' | 'In development' | 'Concept' | 'Practical work'
export type ArchNode = { id: string; label: string; x: number; y: number; info: string }
export type Project = {
  id: string
  title: string
  status: ProjectStatus
  /** false = structure is indicative and must be confirmed before publishing */
  verified: boolean
  overview: string
  problem: string
  objectives: string[]
  requirements: string[]
  tools: string[]
  nodes: ArchNode[]
  links: [string, string][]
  flow: string[]
  flowNote: string
  approach: string
  challenges: string
  evidence: string
  photos?: Photo[]
  apps?: { label: string; href: string }[]
}

const shots = (from: number, captions: string[]): Photo[] =>
  captions.map((alt, i) => ({ src: `/images/tunisair/t${from + i}.jpg`, alt, format: 'A' }))

const TBD = 'To be documented.'

/** Builds a left-to-right chain of nodes for projects whose exact topology is not yet documented. */
function chain(items: [string, string][]): { nodes: ArchNode[]; links: [string, string][] } {
  const step = 520 / Math.max(items.length - 1, 1)
  const nodes = items.map(([label, info], i) => ({
    id: `n${i}`,
    label,
    info,
    x: 40 + i * step,
    y: 170,
  }))
  return { nodes, links: nodes.slice(1).map((n, i): [string, string] => [nodes[i].id, n.id]) }
}

const netops = chain([
  ['Flask app', 'Python web application. Exact routes and features: to be documented.'],
  ['SQLite', 'Local database used by the project. Schema: to be documented.'],
  ['Selenium', 'Browser automation used for tests.'],
  ['Pytest', 'Test runner used to organise the tests.'],
])
const netmind = chain([
  ['Input', 'Network data given to the application. Format: to be documented.'],
  ['Investigation', 'Core logic of the application. Details: to be documented.'],
  ['Interface', 'How results are shown to the user. Screens: to be documented.'],
])
const cloudops = chain([
  ['Cloud resources', 'Resources the project observes. Provider: to be documented.'],
  ['Monitoring', 'Collection of information. Not yet implemented in detail.'],
  ['Intelligence', 'Analysis layer. Under development.'],
])
const twin = chain([
  ['Industrial data', 'Concept: source data of an industrial process.'],
  ['AI models', 'Concept: analysis and prediction.'],
  ['Digital twin', 'Concept: virtual representation of the system.'],
])

export const projects: Project[] = [
  {
    id: 'tunisair-ccna',
    title: 'Tunisair: two-site network (CCNA)',
    status: 'Completed',
    verified: true,
    overview: 'A network linking the Tunis headquarters and the Sfax agency over a serial WAN link, addressed with VLSM from 172.16.0.0/16.',
    problem: 'Connect two sites and about 5,700 hosts without wasting addresses.',
    objectives: ['Size each subnet to its host count', 'Link Tunis and Sfax', 'Host web, mail and DNS servers at headquarters'],
    requirements: ['Technical services: 3000 hosts (172.16.0.0/20)', 'Sfax agency: 2000 hosts (172.16.16.0/21)', 'Management: 600 hosts (172.16.24.0/22)', 'Servers: 90 hosts (172.16.28.0/25)', 'WAN: 2 hosts (172.16.28.128/30)'],
    tools: ['VLSM', 'Cisco 2911 routers', 'Cisco 2960 switches', 'IPv4'],
    nodes: [
      { id: 'tech', label: 'Technical LAN', x: 90, y: 50, info: '172.16.0.0/20, gateway 172.16.0.1.' },
      { id: 'mgmt', label: 'Management', x: 90, y: 150, info: '172.16.24.0/22, gateway 172.16.24.1.' },
      { id: 'srv', label: 'Servers', x: 90, y: 250, info: 'Web, mail and DNS in 172.16.28.0/25.' },
      { id: 'tun', label: 'R-TUN', x: 300, y: 150, info: 'Headquarters router, serving the three Tunis LANs.' },
      { id: 'sfx', label: 'R-SFAX', x: 420, y: 150, info: 'Agency router, linked to R-TUN by 172.16.28.128/30.' },
      { id: 'agency', label: 'Sfax LAN', x: 540, y: 250, info: '172.16.16.0/21, gateway 172.16.16.1.' },
    ],
    links: [['tech', 'tun'], ['mgmt', 'tun'], ['srv', 'tun'], ['tun', 'sfx'], ['sfx', 'agency']],
    flow: ['agency', 'sfx', 'tun', 'srv'],
    flowNote: 'Path: a Sfax PC reaches the Tunis servers across the WAN link.',
    approach: 'Subnets were allocated from the largest need to the smallest.',
    challenges: '1022 usable addresses cover the 600 management hosts, while /23 would give only 510.',
    evidence: 'Handwritten topology and VLSM calculations.',
    photos: shots(1, ['CCNA topology', 'VLSM calculations for the agency, technical and management LANs', 'Server and WAN calculations, project description', 'Addressing table and router interfaces']),
  },
  {
    id: 'tunisair-tcpip',
    title: 'Tunisair: hierarchical campus (TCP/IP)',
    status: 'Completed',
    verified: true,
    overview: 'A hierarchical architecture with one router, 2 core, 2 distribution, 3 department and 6 access switches, plus a server switch. Team project with Eya Trabelsi.',
    problem: 'Separate the services while keeping the network available if a cable fails.',
    objectives: ['Segment services with VLANs', 'Add redundancy between layers', 'Aggregate busy links', 'Isolate switch management'],
    requirements: ['VLAN 10 to 60: departments', 'VLAN 70: servers', 'VLAN 99: management', 'VLAN 999: unused ports'],
    tools: ['VLAN', '802.1Q trunks', 'EtherChannel', 'Rapid PVST+', 'VTP', 'Router-on-a-stick'],
    nodes: [
      { id: 'r', label: 'Router R1', x: 300, y: 30, info: 'Routes between VLANs (router-on-a-stick).' },
      { id: 'srv', label: 'Server switch', x: 510, y: 30, info: 'HTTP, DNS and mail servers, VLAN 70.' },
      { id: 'c1', label: 'CORE1', x: 190, y: 105, info: 'Left core switch, VTP source for the VLANs.' },
      { id: 'c2', label: 'CORE2', x: 410, y: 105, info: 'Right core switch.' },
      { id: 'd1', label: 'DIST1', x: 190, y: 185, info: 'Left distribution switch.' },
      { id: 'd2', label: 'DIST2', x: 410, y: 185, info: 'Right distribution switch.' },
      { id: 'acc', label: 'Departments', x: 300, y: 265, info: 'Administration, production and technical switches with their access switches.' },
    ],
    links: [['r', 'srv'], ['r', 'c1'], ['r', 'c2'], ['c1', 'c2'], ['c1', 'd1'], ['c2', 'd2'], ['d1', 'd2'], ['d1', 'acc'], ['d2', 'acc']],
    flow: ['acc', 'd1', 'c1', 'r', 'srv'],
    flowNote: 'Path: a user VLAN reaches a server through routing on R1.',
    approach: 'Three layers, one VLAN per service, trunks and EtherChannel between switches.',
    challenges: 'Redundant links create loops, handled by Rapid PVST+.',
    evidence: 'Verified with show vlan brief, show interfaces trunk, show etherchannel summary and show ip route.',
    photos: shots(5, ['Hierarchical topology', 'Device roles and port-to-port links', 'End-device ports, VLANs and addressing', 'Project presentation and IP list', 'Topology characteristics and check commands']),
  },
  {
    id: 'netops-testlab',
    title: 'NetOps TestLab',
    status: 'In development',
    verified: false,
    overview: 'A network-operations testing environment, work in progress. The Python environment and Selenium check are ready; the application and tests come next.',
    problem: TBD,
    objectives: [TBD],
    requirements: [TBD],
    tools: ['Python', 'Flask', 'SQLite', 'Selenium', 'Pytest'],
    ...netops,
    flow: ['n0', 'n1', 'n2', 'n3'],
    flowNote: 'Indicative order only. Confirm what is implemented and what is planned.',
    approach: TBD,
    challenges: TBD,
    evidence: 'Add screenshots of the application and the test report.',
  },
  {
    id: 'netmind',
    title: 'NetMind',
    status: 'Completed',
    verified: true,
    overview: 'An investigation lab for network incidents, paired with a critical-thinking form that links to it.',
    problem: 'Practise reasoning about a network fault instead of guessing.',
    objectives: ['Observe, form a hypothesis, verify, conclude', 'Reflect on how you decide at work'],
    requirements: ['Runs in the browser'],
    tools: ['HTML', 'CSS', 'JavaScript'],
    nodes: [
      { id: 'form', label: 'Thinking form', x: 80, y: 150, info: 'Six everyday situations that produce a thinking profile.' },
      { id: 'lab', label: 'NetMind lab', x: 300, y: 150, info: 'Opened from the form.' },
      { id: 'dns', label: 'DNS mission', x: 510, y: 80, info: 'Domain names no longer resolve.' },
      { id: 'vlan', label: 'VLAN mission', x: 510, y: 220, info: 'Two departments cannot communicate.' },
    ],
    links: [['form', 'lab'], ['lab', 'dns'], ['lab', 'vlan']],
    flow: ['form', 'lab', 'dns'],
    flowNote: 'Start with the form, then open the lab and pick a mission.',
    approach: 'Two linked web pages.',
    challenges: 'Turning troubleshooting into a method a beginner can follow.',
    evidence: 'Live demo available.',
    apps: [
      { label: 'Open the form', href: '/netmind/formcritique.html' },
      { label: 'Open the lab', href: '/netmind/netmind.html' },
    ],
  },
  {
    id: 'cloudops-intelligence',
    title: 'CloudOps Intelligence',
    status: 'In development',
    verified: false,
    overview: 'A project currently under development around cloud operations.',
    problem: TBD,
    objectives: [TBD],
    requirements: [TBD],
    tools: [TBD],
    ...cloudops,
    flow: ['n0', 'n1', 'n2'],
    flowNote: 'Indicative flow. No feature is presented as completed.',
    approach: TBD,
    challenges: TBD,
    evidence: 'Add material when available.',
  },
  {
    id: 'industrial-ai-digital-twin',
    title: 'Industrial AI & Digital Twin Platform',
    status: 'Concept',
    verified: false,
    overview: 'An exploratory project concept. Nothing here is implemented yet.',
    problem: TBD,
    objectives: [TBD],
    requirements: [TBD],
    tools: [TBD],
    ...twin,
    flow: ['n0', 'n1', 'n2'],
    flowNote: 'Conceptual architecture, not an implementation.',
    approach: TBD,
    challenges: TBD,
    evidence: 'Add concept documents when available.',
  },
]
