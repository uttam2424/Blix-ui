import React from 'react'
import Navbar from './Navbar'
import { WavyBackgroundDemo } from './components/ui/WavyBackgroundDemo'
import Hero from './components/ui/Hero'
import Page1 from './section/Page1'
import Page2 from './section/Page2'

const App = () => {
  return (
    <>
      <div className=''>
        <div className=''>
          <Page1 />
          <Page2 />
        </div>

      </div>
    </>
  )
}

export default App