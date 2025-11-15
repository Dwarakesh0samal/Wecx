import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import ejs from 'ejs'

/**
 * Render template files with spec data
 * Reads all files from template directory and renders them as EJS templates
 * @param {string} templateId - Template directory name (e.g., 'nextjs-starter')
 * @param {Object} spec - Specification object to interpolate
 * @returns {Promise<Record<string, string>>} - Map of file paths to rendered content
 */
export async function renderTemplate(templateId, spec) {
  // Resolve templates relative to this package directory so imports work
  const __filename = fileURLToPath(import.meta.url)
  const __dirname = path.dirname(__filename)
  const templateRoot = path.join(__dirname, '..', 'templates', templateId)
  
  // Recursively walk directory tree
  async function walk(dir) {
    const res = []
    const items = await fs.readdir(dir, { withFileTypes: true })
    for (const it of items) {
      const full = path.join(dir, it.name)
      if (it.isDirectory()) {
        res.push(...await walk(full))
      } else {
        res.push(full)
      }
    }
    return res
  }
  
  const files = {}
  const paths = await walk(templateRoot)
  for (const p of paths) {
    const rel = path.relative(templateRoot, p)
    const content = await fs.readFile(p, 'utf8')
    // render EJS templates with spec
    const out = await ejs.render(content, { spec }, { async: true })
    files[rel] = out
  }
  return files
}
