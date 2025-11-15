import path from 'path'
import fsPromises from 'fs/promises'
import { createWriteStream } from 'fs'
import archiver from 'archiver'

export async function createTarball(projectId, files) {
  const outDir = path.join('/tmp', 'webappgen', projectId)
  await fsPromises.mkdir(outDir, { recursive: true })
  for (const [rel, content] of Object.entries(files)) {
    const full = path.join(outDir, rel)
    await fsPromises.mkdir(path.dirname(full), { recursive: true })
    await fsPromises.writeFile(full, content, 'utf8')
  }
  const tarPath = path.join('/tmp', `webappgen-${projectId}.zip`)

  // create zip and wait for completion
  return await new Promise((resolve, reject) => {
    const output = createWriteStream(tarPath)
    const archive = archiver('zip', { zlib: { level: 9 } })
    output.on('close', () => resolve(tarPath))
    output.on('error', (err) => reject(err))
    archive.on('error', (err) => reject(err))
    archive.pipe(output)
    archive.directory(outDir, false)
    archive.finalize().catch(reject)
  })
}
