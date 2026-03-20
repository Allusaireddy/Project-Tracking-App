import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <header>
      <h1>ProjectFlow AI</h1>
      <div className="text-sm text-gray">Smart Tracking System</div>
    </header>
    <App />
  </React.StrictMode>,
)
