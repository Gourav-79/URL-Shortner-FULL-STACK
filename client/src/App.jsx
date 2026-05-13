import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [url, setUrl] = useState('')
  const [urls, setUrls] = useState([])
  const [loading, setLoading] = useState(false)
  const [newShortUrl, setNewShortUrl] = useState(null)
  const [copyStatus, setCopyStatus] = useState('Copy')

  const API_BASE = 'http://localhost:5005'

  useEffect(() => {
    fetchUrls()
  }, [])

  const fetchUrls = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/urls`)
      const data = await res.json()
      setUrls(data)
    } catch (err) {
      console.error('Failed to fetch URLs:', err)
    }
  }

  const handleShorten = async (e) => {
    e.preventDefault()
    if (!url) return

    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/shorten`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ original_url: url }),
      })
      const data = await res.json()
      setNewShortUrl(data.short_url)
      setUrl('')
      fetchUrls()
    } catch (err) {
      console.error('Error shortening URL:', err)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text, isNew = false) => {
    navigator.clipboard.writeText(text)
    if (isNew) {
      setCopyStatus('Copied!')
      setTimeout(() => setCopyStatus('Copy'), 2000)
    }
  }

  return (
    <div className="app-container">
      <header>
        <h1>Zenith.ly</h1>
        <p>Premium URL Shortening for Modern Creators</p>
      </header>

      <main className="input-section glass-card">
        <form onSubmit={handleShorten} className="input-group">
          <input
            type="url"
            placeholder="Paste your long link here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
          <button type="submit" className="shorten-btn" disabled={loading}>
            {loading ? 'Shortening...' : 'Shorten Link'}
          </button>
        </form>

        {newShortUrl && (
          <div className="result-card">
            <span className="short-url">{newShortUrl}</span>
            <button 
              className="copy-btn" 
              onClick={() => copyToClipboard(newShortUrl, true)}
            >
              {copyStatus}
            </button>
          </div>
        )}
      </main>

      <section className="table-section glass-card">
        <h2>Recent Links</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Original URL</th>
                <th>Short Link</th>
                <th>Created</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {urls.map((u) => (
                <tr key={u.id}>
                  <td className="original-url-cell">{u.original_url}</td>
                  <td>
                    <a href={u.short_url} target="_blank" rel="noreferrer" className="short-url-cell">
                      {u.short_id}
                    </a>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                  <td>
                    <button 
                      className="copy-icon-btn"
                      onClick={() => copyToClipboard(u.short_url)}
                      title="Copy to clipboard"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
              {urls.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    No links shortened yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default App
