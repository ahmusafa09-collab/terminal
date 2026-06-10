import React from 'react'
import { ScreenCountainer } from '../shared/ScreenCountainer'

export const LeadingHealthcareProviders = () => {
  return (
    <div>
        <ScreenCountainer>
            <div className='flex justify-between items-center  rounded-md py-15'>
                <img width={500} height={377} src="/public/image/illustration.png" alt="" />
                
                <div className='flex flex-col justify-center p-10 items-start gap-3 '>
                    <h1 className='font-bold text-3xl'>
                        Leading healthcare providers
                    </h1>
                    <span className='w-14 h-1 bg-black block mt-3 mb-10'></span>
                    <p className='text-[#7D7987]'>
                        Trafalgar provides progressive, and affordable healthcare, accessible on mobile and online for everyone. To us, it’s not just work. We take pride 
                        in the solutions we deliver
                    </p>
                    <button>learn more</button>
                </div>
            </div>
        </ScreenCountainer>
    </div>
  )
}
