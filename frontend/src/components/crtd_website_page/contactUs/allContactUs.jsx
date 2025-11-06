import React from 'react'
import Navbar from '../../navbar'
import ContactSection from './contactUs/contactSection'
import BusinessConnectForm from './contactUs/businessConnectForm'
import Footer from '../footer'



const AllContactUs = () => {
  return (
    <div className='contact'>
      <Navbar />
      <ContactSection />
      <BusinessConnectForm />
      <Footer />
    </div>
  )
}

export default AllContactUs