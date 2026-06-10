import React from 'react'
import { ScreenCountainer } from '../shared/ScreenCountainer'

export const HeaderSection = () => {
  return (
    
        <ScreenCountainer> 
            <div className='flex items-center justify-between py-20'>
                <div className='flex flex-col gap-10'>
                    <h1 className='font-bold text-5xl'>
                       Virtual healthcare <br />for you
                     </h1>
                    <p className='text-[#7D7987]'>
                        Trafalgar provides progressive, and affordable healthcare, accessible on mobile and online <br />for everyone
                    </p>
                    <div className='flex  gap-4'>
                       <button className=' bg-[#458FF6] font-bold text-[18px] text-white rounded-[56px] py-3 w-[200px] h-[56px]'>
                        Consult today
                        </button>
                        <img className='flex self-end w-24' src="/public/shared/logo.svg" alt="" />
                    </div>
                </div>
                <img width={593} height={598} src="/public/image/illustration.png" alt="" />
            </div>
        </ScreenCountainer>
    
  )
}
