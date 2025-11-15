import { generateFromPrompt } from '@webappgen/codegen'
import { createTarball } from './builders/tarball-builder.js'

async function run() {
  // placeholder: accept input via CLI args or a message queue
  const prompt = process.argv[2] || 'A todo app with auth'
  console.log('Generating for prompt:', prompt)
  const { projectId, files } = await generateFromPrompt(prompt)
  console.log('Generated:', projectId, Object.keys(files).length, 'files')
  const tarPath = await createTarball(projectId, files)
  console.log('Tarball created at', tarPath)
  // optionally push to GitHub or call Vercel API here
}
run().catch(err=>{ console.error(err); process.exit(1) })
