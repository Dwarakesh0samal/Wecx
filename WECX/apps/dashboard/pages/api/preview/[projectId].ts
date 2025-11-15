import type { NextApiRequest, NextApiResponse } from 'next'
import path from 'path'
import fs from 'fs/promises'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { projectId } = req.query as { projectId: string }
  const base = path.join('/tmp', 'webappgen', projectId)
  try {
    const indexPath = path.join(base, 'index.html')
    const stat = await fs.stat(indexPath)
    const html = await fs.readFile(indexPath, 'utf8')
    res.setHeader('Content-Type', 'text/html')
    res.status(200).send(html)
  } catch (err) {
    res.status(404).json({ error: 'Preview not found' })
  }
}
