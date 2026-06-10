import React from 'react'
import { ScreenCountainer } from '../shared/ScreenCountainer'

export const CardTestimonial = () => {
  return (
    <div>
        <ScreenCountainer className='flex flex-col items-center gap-5  rounded-md  bg-blue-300 p-10'>
            
                <h1 className='font-bold text-3xl'>
                    What our customer are saying
                </h1>
                <span className='w-14 h-1 rounded-md bg-black block mt-3 mb-10'></span>

                <div className='flex  items-center gap-50'>
                    <div className='flex gap-5 items-center'>
                        <img className='w-[80px] h-[80px] rounded-full bg-amber-50' src="/public/icon/Frame.png" alt="" />
                        <div>
                            <h1 className='text-xl font-bold'>Edward Newgate</h1>
                            <p className='text-[#7D7987]'>Founder Circle</p>
                        </div>
                    </div>
                    <p className='text-[#c7c5cc]'>“Our dedicated patient engagement app and <br /> 
                        web portal allow you to access information <br /> instantaneously (no tedeous form, long calls, <br /> 
                        or administrative hassle) and securely”</p>
                </div>
            
        </ScreenCountainer>
    </div>
  )
}
