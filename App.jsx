import { useState, useEffect } from 'react'

function App() {
  const [backendMessage, setBackendMessage] = useState('Sedang menghubungi Golang...')
  
  // Contoh logic sederhana bawaan React untuk state lokal
  const [count, setCount] = useState(0)

  useEffect(() => {
    // Memanggil API backend Golang
    fetch('http://localhost:8080/api/hello')
      .then(res => res.json())
      .then(data => {
        setBackendMessage(data.message)
      })
      .catch(err => {
        console.error(err)
        setBackendMessage('Backend Golang Error/Belum Menyala')
      })
  }, [])

  return (
    <div className="container" style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Kalkulator React + Vite</h1>
      
      <div style={{
          padding: '20px', 
          margin: '20px auto', 
          maxWidth: '500px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: '#f9f9f9'
      }}>
        <h2>Status Backend Golang</h2>
        <p style={{ fontWeight: "bold", color: "#28a745" }}>{backendMessage}</p>
      </div>

      <div style={{ padding: '20px', border: "1px dashed #ccc", display: "inline-block" }}>
        <h2>Tampilan Kalkulator Anda</h2>
        <p>Anda dapat memasukkan komponen kalkulator yang telah Anda buat di sini.</p>
        <button onClick={() => setCount(count + 1)} style={{ padding: "10px", fontSize: "16px", cursor: "pointer" }}>
          Klik Test React (Jumlah: {count})
        </button>
      </div>
    </div>
  )
}

export default App
