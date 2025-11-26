import Navbar from './components/Navbar'
import Home from './pages/Home'

function App() {
  return (
    <div className="min-h-screen flex justify-center p-4">
      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-7xl">
        <Navbar />
        <Home />
      </div>
    </div>
  )
}

export default App
