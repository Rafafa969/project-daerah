import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Provinsi from './pages/Provinsi'
import Kabupaten from './pages/Kabupaten'
import Islands from './pages/Islands'
import Island from './pages/Island'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/provinsi" element={<Provinsi />} />
            <Route path="/provinsi/:idProv/kabupaten" element={<Kabupaten />} />
            <Route path="/pulau" element={<Islands />} />
            <Route path="/pulau/:id" element={<Island />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App