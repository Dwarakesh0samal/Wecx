import React, { useState } from 'react'
import axios from 'axios'

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ projectId?: string; previewUrl?: string } | null>(null)
  async function onGenerate() {
    setLoading(true)
    try {
      const res = await axios.post('/api/generate', { prompt })
      setResult(res.data)
    } catch (e) {
      console.error(e)
      alert('Generation failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: 32 }}>
      <h1>WebApp Generator</h1>
      <textarea value={prompt} onChange={(e)=>setPrompt(e.target.value)} rows={6} style={{width:'100%'}} placeholder="Describe the app you want..." />
      <div style={{marginTop:12}}>
        <button onClick={onGenerate} disabled={loading || !prompt}>
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </div>

      {result?.previewUrl && (
        <div style={{marginTop:20}}>
          <h3>Preview</h3>
          <a href={result.previewUrl} target="_blank" rel="noreferrer">{result.previewUrl}</a>
        </div>
      )}
    </div>
  )
}
