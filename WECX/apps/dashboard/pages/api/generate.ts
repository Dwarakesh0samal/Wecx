import type { NextApiRequest, NextApiResponse } from 'next'
import path from 'path'
import fs from 'fs/promises'
// import codegen package dynamically to avoid Next.js bundling issues

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { prompt } = req.body
  if (!prompt) return res.status(400).json({ error: 'prompt required' })

  // generate project files (returns files map and projectId)
  const codegen = await import('@webappgen/codegen')
  const { generateFromPrompt } = codegen
  const { projectId, files } = await generateFromPrompt(prompt)

  // write files to /tmp/<projectId> for preview (simple local preview)
  const base = path.join('/tmp', 'webappgen', projectId)
  await fs.mkdir(base, { recursive: true })
  await Promise.all(Object.entries(files).map(async ([p, content])=>{
    const full = path.join(base, p)
    await fs.mkdir(path.dirname(full), { recursive: true })
    await fs.writeFile(full, content, 'utf8')
  }))

  // for local preview, preview API will serve index.html from that folder
  const previewUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/preview/${projectId}`
  res.status(200).json({ projectId, previewUrl })
}
