import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { NewCourses } from './components/NewCources'
import { ExestingCources } from './components/ExestingCources'

import './App.css'

function App() {
  return (
    <>
      <div>
        <Navbar />
        <Hero />
        <NewCourses />
        <ExestingCources />
      </div>
    </>
  )
}

export default App
