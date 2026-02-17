import React, { useState } from 'react'
import Header from './components/Header'
import SearchForm from './components/SearchForm'
import SearchOutput from './components/SearchOutput'
import './App.css'

export default function App() {
  const [result, setResult] = useState(null)

  return (
    <div >
      <div >
        <Header />
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <SearchForm onSearch={(payload) => setResult({ ...payload, timestamp: new Date().toISOString() })} />
        </div>
      </div>
    </div>
  )
}
