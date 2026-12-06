#!/usr/bin/env node
/**
 * Verifica as regras de importação do Feature-Sliced Design.
 * Uso (na raiz do repositório):  node .claude/skills/refatorar-portfolio/scripts/check-fsd.mjs web/src
 *
 * Regras:
 *  1. Todo arquivo .ts/.tsx fica em uma camada: app, pages, widgets, features, entities, shared.
 *  2. Uma camada só importa camadas ABAIXO dela (app > pages > widgets > features > entities > shared).
 *  3. Slices da mesma camada não se importam entre si.
 *  4. De fora, um slice só é importado pela API pública (index.ts): '@/entities/project', nunca '@/entities/project/ui/X'.
 *  5. shared é importado por segmento: '@/shared/ui', '@/shared/lib', '@/shared/config'.
 *  6. Dentro do próprio slice use import relativo.
 *  7. Todo slice de entities/features/widgets/pages tem index.ts.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'

const LAYERS = ['shared', 'entities', 'features', 'widgets', 'pages', 'app']
const SLICED = new Set(['entities', 'features', 'widgets', 'pages'])
const root = resolve(process.argv[2] ?? 'web/src')
const problems = []
const rel = (p) => relative(process.cwd(), p).split(sep).join('/')

if (!existsSync(root)) {
  console.error(`Pasta não encontrada: ${root}`)
  process.exit(2)
}

function locate(absPath) {
  const parts = relative(root, absPath).split(sep)
  const layer = parts[0]
  if (!LAYERS.includes(layer)) return null
  const sliced = SLICED.has(layer)
  return { layer, slice: sliced ? parts[1] ?? null : null, rest: parts.slice(sliced ? 2 : 1) }
}

const IMPORT_RE =
  /(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)|import\s+['"]([^'"]+)['"]/g

function checkFile(file) {
  const from = locate(file)
  if (!from) {
    problems.push(`${rel(file)}: fora das camadas FSD (${LAYERS.join(', ')})`)
    return
  }
  const source = readFileSync(file, 'utf8')
  for (const match of source.matchAll(IMPORT_RE)) {
    const spec = match[1] ?? match[2] ?? match[3]
    let target
    if (spec.startsWith('@/')) target = join(root, spec.slice(2))
    else if (spec.startsWith('.')) target = resolve(dirname(file), spec)
    else continue // pacote npm
    const to = locate(target)
    if (!to) {
      problems.push(`${rel(file)}: importa "${spec}", que está fora das camadas FSD`)
      continue
    }
    const sameUnit = from.layer === to.layer && from.slice === to.slice
    if (sameUnit) {
      if (spec.startsWith('@/') && SLICED.has(from.layer)) {
        problems.push(`${rel(file)}: dentro do próprio slice use import relativo, não "${spec}"`)
      }
      continue
    }
    const fromIndex = LAYERS.indexOf(from.layer)
    const toIndex = LAYERS.indexOf(to.layer)
    if (toIndex >= fromIndex) {
      const why = toIndex === fromIndex ? 'slices da mesma camada não se importam' : 'camada de baixo não importa camada de cima'
      problems.push(`${rel(file)}: ${why} ("${from.layer}" → "${spec}")`)
      continue
    }
    if (SLICED.has(to.layer)) {
      const publicApi = to.rest.length === 0 || (to.rest.length === 1 && /^index(\.tsx?)?$/.test(to.rest[0]))
      if (!publicApi) problems.push(`${rel(file)}: importe "@/${to.layer}/${to.slice}" (API pública), não "${spec}"`)
    } else if (to.layer === 'shared' && to.rest.length > 1) {
      problems.push(`${rel(file)}: importe o segmento "@/shared/${to.rest[0]}", não "${spec}"`)
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (/\.(ts|tsx)$/.test(name) && !name.endsWith('.d.ts')) checkFile(path)
  }
}

walk(root)

for (const layer of SLICED) {
  const layerDir = join(root, layer)
  if (!existsSync(layerDir)) continue
  for (const slice of readdirSync(layerDir)) {
    if (!statSync(join(layerDir, slice)).isDirectory()) {
      problems.push(`${rel(join(layerDir, slice))}: arquivo solto na camada "${layer}" (crie um slice)`)
      continue
    }
    if (!existsSync(join(layerDir, slice, 'index.ts'))) problems.push(`${rel(join(layerDir, slice))}: falta index.ts (API pública)`)
  }
}

if (problems.length > 0) {
  console.error(`✗ FSD: ${problems.length} problema(s)`)
  for (const problem of problems) console.error(`  - ${problem}`)
  process.exit(1)
}
console.log('✓ FSD: camadas, slices e APIs públicas respeitados')
