import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './components/Home'
import Story from './components/Story'
import Characters from './components/Characters'
import Gallery from './components/Gallery'
import About from './components/About'
import './App.css'

function App() {
  return (
    <Router>
      <div className="mushishi-container">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

