import { generateFromPrompt } from '@webappgen/codegen'
import { createTarball } from '../builders/tarball-builder.js'

/**
 * Main generation task
 * Orchestrates the entire code generation and build process
 * @param {Object} options
 * @param {string} options.prompt - User prompt
 * @param {string} options.projectId - Optional project ID
 * @param {string} options.templateId - Optional template choice
 * @returns {Promise<Object>} - Generation result
 */
export async function generateTask(options) {
  const { prompt, projectId, templateId } = options
  
  try {
    // Step 1: Generate from prompt
    console.log(`[Task] Generating project from prompt: "${prompt}"`)
    const generation = await generateFromPrompt(prompt, { templateId })
    
    // Use provided projectId or generated one
    const finalProjectId = projectId || generation.projectId
    
    // Step 2: Build zip for deployment
    console.log(`[Task] Building project ${finalProjectId} for deployment`)
    const tarballPath = await createTarball(finalProjectId, generation.files)

    // Step 3: Return result
    const result = {
      projectId: finalProjectId,
      prompt,
      spec: generation.spec,
      tarballPath,
      buildTarget: 'zip',
      timestamp: new Date().toISOString(),
      status: 'completed',
    }
    
    console.log(`[Task] Generation completed: ${finalProjectId}`)
    return result
  } catch (error) {
    console.error('[Task] Generation failed:', error)
    throw new Error(`Generation task failed: ${error.message}`)
  }
}
