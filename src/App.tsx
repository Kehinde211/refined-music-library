import { useState } from 'react'
import { Link } from 'react-router-dom'
import './App.css'
import NavBar from './client/components/layout/NavBar'
import { Footer } from './client/components/layout/Footer'
import coverimage from './assets/coverimage.jpg'
import { Sun } from "lucide-react"

function App() {
  const [isRed, setIsRed] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  const handleColorChangeUponClick = () => {
    setIsRed((prev) => !prev)
  }

  const changeBackgroundColor = () => {
    setIsDarkMode((prev) => !prev)
  }

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${isDarkMode ? 'bg-[#1b100c]' : 'bg-white text-gray-900'
      }`}>
      <Sun onClick={changeBackgroundColor} className={`${isDarkMode ? 'text-white' : 'text-gray-500'}`}/>
      <NavBar />

      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">


          <div className="flex-1 space-y-6">
            <button
              onClick={handleColorChangeUponClick}
              className={`${isRed ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'
                } text-white text-xs py-2 px-2 rounded-lg transition-colors duration-200 shadow-md cursor-pointer`}
            >
              Discover your sound
            </button>

            <h1 className={`text-4xl md:text-5xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Your Music Perfectly Curated
            </h1>
            <p className="w-full md:w-3/4 max-w-xl text-lg text-gray-600 leading-relaxed">
              The ultimate sanctuary for audiophiles. Organize your library, discover rising artistes, and experience your collection like never before.
            </p>

            <div className="flex flex-row items-center gap-4 pt-2">
              <Link to="/library">
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-sm cursor-pointer">
                  Start Your Library
                </button>
              </Link>

              <Link to="/browse">
                <button className="border border-gray-800 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors cursor-pointer">
                  Browse Demo
                </button>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Cover Image */}
          <div className="flex-1 flex justify-center">
            <img
              src={coverimage}
              className="w-full max-w-lg rounded-2xl shadow-xl object-cover"
              alt="Cover Art Collection"
            />
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App