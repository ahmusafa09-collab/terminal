import React from 'react'
import NavbarSection from './components/feature/NavbarSection'
import { ServiceSection } from './components/feature/ServiceSection'
import { HeaderSection } from './components/feature/HeaderSection'
import { LeadingHealthcareProviders } from './components/feature/LeadingHealthcareProviders'
import { CardTestimonial } from './components/feature/CardTestimonial'
import ArticleCard from './components/feature/ArticleCard'



const App = () => {
  return (
    <div className='w-screen h-full bg-[#E5E5E5]'>
      <NavbarSection/>
      <HeaderSection/>
      <ServiceSection/>
      <LeadingHealthcareProviders/>
      <CardTestimonial/>
      <ArticleCard/>
    </div>
  )
}

export default App
