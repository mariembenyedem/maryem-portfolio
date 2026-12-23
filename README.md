# Maryem Ben Yedem — Portfolio

## Run on Windows (VS Code)
1. Install Node.js LTS from nodejs.org.
2. In VS Code: Terminal > New Terminal (opens inside the project folder).
3. `npm install` then `npm run dev` → open http://localhost:3000
4. Check before publishing: `npm run build`

## Where to edit
| What | File |
|---|---|
| Name, email, links | `lib/content.ts` → `site` |
| About, interests, events, certificates | `lib/content.ts` |
| Projects (all 12 sections + diagram nodes) | `lib/projects.ts` |
| Every photo path | `lib/content.ts` → `photos` (change the path once, it updates everywhere) |

## Images (`public/images/...`)
| Folder | Content | Format / size |
|---|---|---|
| `profile/` or `profile.jpeg` | your photo | JPEG/WebP, 800×1000 |
| `projects/<project-id>/` | topology, addressing, screenshots | PNG, 1600 px wide |
| `certificates/`, `steg/`, `successful-tunisia/`, `code-etape/`, `tajmaana/`, `radio/` | event and certificate photos | JPEG, 1600 px wide |

Project ids: tunisair-network, netops-testlab, netmind, cloudops-intelligence, industrial-ai-digital-twin.

## Deploy
Push to GitHub, import the repository on vercel.com (preset: Next.js), click Deploy.
