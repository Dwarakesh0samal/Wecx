import { promptToSpec } from './llm.js'
import { renderTemplate } from './renderer.js'
import crypto from 'crypto'

/**
 * Public API: Generate project files from a natural language prompt
 * @param {string} prompt - User description of the app
 * @param {Object} opts - Options
 * @param {string} opts.templateId - Template to use (default: 'nextjs-starter')
 * @returns {Promise<{projectId: string, files: Record<string, string>, spec: Object}>}
 */
export async function generateFromPrompt(prompt, opts = {}) {
  const spec = await promptToSpec(prompt)
  // choose a template (hardcoded)
  const templateId = opts.templateId || 'nextjs-starter'
  const files = await renderTemplate(templateId, spec)
  const projectId = crypto.randomBytes(6).toString('hex')
  return { projectId, files, spec }
}
