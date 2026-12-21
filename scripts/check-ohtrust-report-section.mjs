import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const source = readFileSync(resolve(root, 'src/components/OHTrust.vue'), 'utf8')

const stylesheet = readFileSync(resolve(root, 'src/components/ohtrust.css'), 'utf8')

const requiredSnippets = [
  'id="evidence-dossier"',
  'id="reports"',
  'class="bio-reference-summary"',
  'class="bio-reference"',
  'class="evidence-dossier-layout"',
  'class="evidence-summary"',
  'class="report-record"',
  'class="report-heading"',
  'class="report-link"',
  '七份原始報告',
  'class="evidence-boundary-grid"',
  '報告可以支持',
  '報告不能代表',
  '原始 PDF 報告為準'
]

const forbiddenSnippets = [
  'class="report-details"',
  'class="report-content"',
  'class="report-meta-grid"',
  'class="report-result"',
  'const basicTests = [',
  'const evidenceRows = [',
  '基本五項安全性測試',
  '急性吸入毒性測試',
  '口服毒性測試',
  '安定性測試',
  '全犬種適用',
  '全貓種適用',
  '原始病毒試驗報告待核對',
  '安全性報告可支持一般接觸情境下的使用安全'
]

const requiredVisualContracts = [
  '--lw-sea: #dcece8',
  '--lw-teal: #237b80',
  '.evidence-dossier-layout',
  '.bio-reference-summary',
  '.report-record',
  '.report-link:focus-visible',
  '@media (max-width: 767px)',
  '@media (prefers-reduced-motion: reduce)'
]

const reportFiles = [
  'public/reports/likewater-sgs-antibacterial.pdf',
  'public/reports/likewater-sgs-fcv.pdf',
  'public/reports/relano-acute-systemic-toxicity.pdf',
  'public/reports/relano-skin-sensitisation.pdf',
  'public/reports/relano-pyrogen-study-rabbits.pdf',
  'public/reports/relano-in-vitro-cytotoxicity.pdf',
  'public/reports/relano-intracutaneous-irritation-rabbits.pdf'
]

const expectedReportRoutes = [
  '/reports/likewater-sgs-antibacterial.pdf',
  '/reports/likewater-sgs-fcv.pdf',
  '/reports/relano-acute-systemic-toxicity.pdf',
  '/reports/relano-in-vitro-cytotoxicity.pdf',
  '/reports/relano-intracutaneous-irritation-rabbits.pdf',
  '/reports/relano-pyrogen-study-rabbits.pdf',
  '/reports/relano-skin-sensitisation.pdf'
]

const missingSnippets = requiredSnippets.filter((snippet) => !source.includes(snippet))
const remainingSnippets = forbiddenSnippets.filter((snippet) => source.includes(snippet))
const missingVisualContracts = requiredVisualContracts.filter((snippet) => !stylesheet.includes(snippet))
const reportsArray = source.match(/const reports = \[(?<body>[\s\S]*?)\n\]/)?.groups.body ?? ''
const reportRoutes = Array.from(
  reportsArray.matchAll(/\blink\s*:\s*(?<quote>["'])(?<route>\/reports\/[^"']+\.pdf)\k<quote>/g),
  (match) => match.groups.route
).sort()
const reportRoutesMatch =
  reportRoutes.length === expectedReportRoutes.length &&
  reportRoutes.every((route, index) => route === expectedReportRoutes[index])
const invalidFiles = reportFiles.filter((relativePath) => {
  const absolutePath = resolve(root, relativePath)

  if (!existsSync(absolutePath)) return true

  const file = readFileSync(absolutePath)
  return file.length < 100_000 || file.subarray(0, 5).toString() !== '%PDF-'
})
const reportHashes = reportFiles
  .filter((relativePath) => existsSync(resolve(root, relativePath)))
  .map((relativePath) => createHash('sha256').update(readFileSync(resolve(root, relativePath))).digest('hex'))
const duplicateReportCount = reportHashes.length - new Set(reportHashes).size

const sectionOrder = [
  'id="product-overview"',
  'id="story"',
  'id="science"',
  'id="evidence-dossier"',
  'id="fcv"',
  'id="sgs-results"',
  'id="team-care-title"',
  'id="daily-use"',
  'id="family-title"',
  'id="daily-care-video"',
  'id="product-detail"'
].map((marker) => source.indexOf(marker))
const sectionsInOrder = sectionOrder.every((index, position) =>
  index >= 0 && (position === 0 || index > sectionOrder[position - 1])
)
const dossierStart = source.indexOf('<details id="evidence-dossier"')
const fcvStart = source.indexOf('<section id="fcv"')
const reportsInDropdown = dossierStart >= 0 && fcvStart > dossierStart &&
  source.slice(dossierStart, fcvStart).includes('v-for="report in reports"') &&
  source.match(/v-for="report in reports"/g)?.length === 1

if (
  missingSnippets.length > 0 ||
  remainingSnippets.length > 0 ||
  missingVisualContracts.length > 0 ||
  !reportRoutesMatch ||
  !sectionsInOrder ||
  !reportsInDropdown ||
  invalidFiles.length > 0 ||
  duplicateReportCount > 0
) {
  console.error(
    [
      `OHTrust report cards missing: ${missingSnippets.join(', ') || 'none'}`,
      `OHTrust still exposes obsolete content: ${remainingSnippets.join(', ') || 'none'}`,
      `OHTrust visual contracts missing: ${missingVisualContracts.join(', ') || 'none'}`,
      `OHTrust report routes in reports array: ${reportRoutes.join(', ') || 'none'} (expected: ${expectedReportRoutes.join(', ')})`,
      `OHTrust designer section sequence: ${sectionsInOrder ? 'correct' : 'incorrect'}`,
      `OHTrust report dropdown: ${reportsInDropdown ? 'correct' : 'incorrect'}`,
      `OHTrust report files missing or invalid: ${invalidFiles.join(', ') || 'none'}`,
      `OHTrust duplicate report files: ${duplicateReportCount}`
    ].join('\n')
  )
  process.exit(1)
}

console.log('OHTrust seven-report publication check passed.')
