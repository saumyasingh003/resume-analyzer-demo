import Navbar from '@/components/Navbar'
import React from 'react'
import HomePage from './Home'
import Footer from '@/components/Footer'

const page = () => {
  return (
    <div>
      <Navbar/>
      <HomePage/>
      <Footer/>
    </div>
  )
}

export default page