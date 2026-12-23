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
}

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
    id: 'tunisair-network',
    title: 'Enterprise Network Architecture — Tunisair',
    status: 'Completed',
    verified: true,
    overview:
      'A hierarchical enterprise network designed in Cisco Packet Tracer, with an addressing plan built by VLSM from 192.168.10.0/24.',
    problem: TBD,
    objectives: ['Organise the network in hierarchical layers', 'Segment addressing with VLSM', 'Provide redundancy at distribution level'],
    requirements: ['Core located at Tunis', 'Two distribution routers for redundancy', 'Servers located at Tunis', 'A LAN /29 network'],
    tools: ['Cisco Packet Tracer', 'VLSM', 'IP addressing'],
    nodes: [
      { id: 'servers', label: 'Servers', x: 90, y: 50, info: 'Servers are located at Tunis. Exact services: to be documented.' },
      { id: 'core', label: 'Tunis core', x: 300, y: 50, info: 'Core of the hierarchy, at Tunis. Device details: to be documented.' },
      { id: 'd1', label: 'Distribution R1', x: 180, y: 150, info: 'First distribution router. Together with R2 it provides redundancy.' },
      { id: 'd2', label: 'Distribution R2', x: 420, y: 150, info: 'Second distribution router, redundant with R1.' },
      { id: 'access', label: 'Access level', x: 300, y: 245, info: 'Access-level organisation of the network. Subnets and VLANs: to be documented.' },
      { id: 'lan', label: 'LAN /29', x: 500, y: 245, info: 'A /29 LAN network mentioned in the project. Its exact attachment point: to be documented.' },
    ],
    links: [['servers', 'core'], ['core', 'd1'], ['core', 'd2'], ['d1', 'access'], ['d2', 'access'], ['d2', 'lan']],
    flow: ['access', 'd1', 'core', 'servers'],
    flowNote: 'Illustrated path: access → distribution R1 → core → servers. If R1 fails, R2 offers the second path.',
    approach: 'Addressing is planned first with VLSM, then devices are configured per layer. Configuration details: to be documented.',
    challenges: TBD,
    evidence: 'Add topology and addressing screenshots.',
  },
  {
    id: 'netops-testlab',
    title: 'NetOps TestLab',
    status: 'Practical work',
    verified: false,
    overview: 'A network-operations testing environment built with Python, Flask, SQLite, Selenium and Pytest.',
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
    verified: false,
    overview: 'A completed application for network investigation.',
    problem: TBD,
    objectives: [TBD],
    requirements: [TBD],
    tools: [TBD],
    ...netmind,
    flow: ['n0', 'n1', 'n2'],
    flowNote: 'Indicative flow. Replace with the real architecture.',
    approach: TBD,
    challenges: TBD,
    evidence: 'Add screenshots of the interfaces.',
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
