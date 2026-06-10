import React from 'react'
import { ScreenCountainer } from '../shared/ScreenCountainer'

const NavbarSection = () => {

    const menuLink =[
        {
            link : "#",
            label : "Home"
        },
        {
            link : "#",
            label : "Find a doctor"
        },
        {
            link : "#",
            label : "Apps"
        },
        {
            link : "#",
            label : "Testimonials"
        },
        {
            link : "#",
            label : "About us"
        }
    ]

  return (
    <div className='w-full py-5'>
       <ScreenCountainer className={`flex items-center justify-between`}>
        <img src="/public/shared/logo.svg" alt="" />
        <div className='flex items-center gap-10'>
            {
                menuLink.map((data) => (
                    <a href={data.link} className='text-lg text-gray-400 hover:text-gray-700'>{data.label}</a>
                ))
            }
        </div>
        </ScreenCountainer> 

        
            
        
    </div>
  )
}

export default NavbarSection