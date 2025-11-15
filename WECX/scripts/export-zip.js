import archiver from 'archiver'
import fs from 'fs'
import path from 'path'

// ZIP export helper
export function zipFolder(folderPath, outPath) {
  return new Promise((resolve, reject)=>{
    const output = fs.createWriteStream(outPath)
    const archive = archiver('zip', { zlib: { level: 9 }})
    output.on('close', ()=>resolve(outPath))
    archive.on('error', err=>reject(err))
    archive.pipe(output)
    archive.directory(folderPath, false)
    archive.finalize()
  })
}
