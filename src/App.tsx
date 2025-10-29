import { useState } from 'react'
import './App.css'
import FAQSection from './components/FAQSection'

function App() {
  const [count, setCount] = useState(0)

 return (
    <div className="min-h-screen bg-white">
      {/* Header */}
    {/*  <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex justify-between items-center">
            <div className="text-2xl font-bold text-gray-800">Three Bays</div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-600 hover:text-gray-900">Home</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Products</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">About</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Contact</a>
            </div>
          </nav>
        </div>
      </header>*/}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about our products, services, and company policies.
          </p>
        </div>

        {/* FAQ Section */}
        <FAQSection />

        {/* Original Demo Content */}
     {/*   <div className="mt-16 text-center">
          <div className="flex justify-center gap-8 mb-8">
            <a href="https://vite.dev" target="_blank">
              <img src="/vite.svg" className="logo" alt="Vite logo" />
            </a>
            <a href="https://react.dev" target="_blank">
              <img src="/react.svg" className="logo react" alt="React logo" />
            </a>
          </div>
          <h1 className="text-2xl font-bold mb-4">Vite + React</h1>
          <div className="card">
            <button onClick={() => setCount((count) => count + 1)} className="bg-purple-900 hover:bg-blue-700 text-white font-bold py-2 px-4 ">
              count is {count}
            </button>
            <p className="mt-4 text-gray-600">
              Edit <code className="bg-gray-100 px-2 py-1 rounded">src/App.tsx</code> and save to test HMR
            </p>
          </div>
          <p className="read-the-docs text-gray-500 mt-4">
            Click on the Vite and React logos to learn more
          </p>
        </div>*/}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p>&copy; Copyright ©2025 Three bays. All rights reserved. | Website hosted and supported by <a href="" class="text-rose-500">Web Set Go</a></p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App