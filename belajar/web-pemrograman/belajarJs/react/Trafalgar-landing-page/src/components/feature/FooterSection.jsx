import React from 'react'
import { ScreenCountainer } from '../shared/ScreenCountainer'

const FooterSection = () => {

    const footerbar =[
        {
            Title : "",
            li : ["About","Testimonials","Find a doctor", "Apps"]
        },
                {
            Title : "",
            li : ["Indonesia","Singapoer","Hongkong", "Canada"]
        },
                {
            Title : "",
            li : ["Help center","Contact support","Instructions", "works"]
        },
        
    ]

  return (
    <ScreenCountainer>
        <div id='foteer'>
            <img src="" alt="" />
            <p>
                Trafalgar provides progressive, and affordable c, accessible on mobile and online for everyone
            </p>
        </div>
        <div>

        </div>
    </ScreenCountainer>
  )
}

export default FooterSection