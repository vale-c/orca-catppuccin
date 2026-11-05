// Copies the workbench colors this plugin maps from catppuccin/vscode's generated themes.
// Usage: node scripts/vendor-vscode.mjs /path/to/catppuccin/vscode
// The checkout's themes must be generated first, with upstream's default options:
//   cd /path/to/catppuccin/vscode && pnpm install
//   cd packages/catppuccin-vsc && npx tsx -e "require('./src/hooks/generateThemes').default()"
// Writes scripts/catppuccin-vscode.json. Run it only to move to a newer upstream commit.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const upstream = process.argv[2]
if (!upstream) {
  console.error('Pass the path of a catppuccin/vscode checkout.')
  process.exit(2)
}
const FLAVORS = ['latte', 'frappe', 'macchiato', 'mocha']
const KEYS = [
  'badge.background',
  'badge.foreground',
  'diffEditor.insertedLineBackground',
  'diffEditor.insertedTextBackground',
  'diffEditor.removedLineBackground',
  'diffEditor.removedTextBackground',
  'editorGroup.border',
  'editorGroupHeader.tabsBackground',
  'editorGutter.addedBackground',
  'editorGutter.deletedBackground',
  'gitDecoration.addedResourceForeground',
  'gitDecoration.deletedResourceForeground',
  'gitDecoration.ignoredResourceForeground',
  'gitDecoration.modifiedResourceForeground',
  'gitDecoration.untrackedResourceForeground',
  'list.activeSelectionBackground',
  'sash.hoverBorder',
  'tab.activeBackground',
  'tab.activeBorderTop',
  'tab.activeForeground',
  'tab.inactiveBackground',
  'tab.inactiveForeground',
  'textLink.foreground'
]

const out = {
  repository: 'https://github.com/catppuccin/vscode',
  commit: execFileSync('git', ['-C', upstream, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
  options: 'default'
}
for (const flavor of FLAVORS) {
  const file = path.join(upstream, 'packages', 'catppuccin-vsc', 'themes', `${flavor}.json`)
  if (!existsSync(file)) {
    throw new Error(`${file} is missing. Generate the themes first, as this script's header says.`)
  }
  const { colors } = JSON.parse(readFileSync(file, 'utf8'))
  out[flavor] = Object.fromEntries(
    KEYS.map((key) => {
      if (typeof colors[key] !== 'string') {
        throw new Error(`${flavor}: upstream sets no ${key}`)
      }
      return [key, colors[key].toLowerCase()]
    })
  )
}
writeFileSync(path.join(import.meta.dirname, 'catppuccin-vscode.json'), `${JSON.stringify(out, null, 2)}\n`)
console.log(`Vendored ${KEYS.length} workbench colors per flavor from catppuccin/vscode ${out.commit}.`)
