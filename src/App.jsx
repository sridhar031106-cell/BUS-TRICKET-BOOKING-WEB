import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import './styles/app.css'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-wrapper">
        <Home />
      </main>
      <Footer />
    </div>
  )
}

export default App
