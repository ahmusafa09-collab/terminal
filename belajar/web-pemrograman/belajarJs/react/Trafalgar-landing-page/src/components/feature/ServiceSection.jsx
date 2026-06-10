import React from 'react'
import { ScreenCountainer } from '../shared/ScreenCountainer'

export const ServiceSection = () => {

    const dataCard =[
        {
            img : "/public/icon/Frame.png",
            alt : "kaca pembesar",
            title : "Search Doctor",
            desc : "Choose your doctor from thousands of specialist, general, and trusted hospitals"
        },
        {
            img : "/public/icon/Frame.png",
            alt : "kaca pembesar",
            title : "Search Doctor",
            desc : "Choose your doctor from thousands of specialist, general, and trusted hospitals"
        },
        {
            img : "/public/icon/Frame.png",
            alt : "kaca pembesar",
            title : "Search Doctor",
            desc : "Choose your doctor from thousands of specialist, general, and trusted hospitals"
        },
        {
            img : "/public/icon/Frame.png",
            alt : "kaca pembesar",
            title : "Search Doctor",
            desc : "Choose your doctor from thousands of specialist, general, and trusted hospitals"
        },
        {
            img : "/public/icon/Frame.png",
            alt : "kaca pembesar",
            title : "Search Doctor",
            desc : "Choose your doctor from thousands of specialist, general, and trusted hospitals"
        },
        {
            img : "/public/icon/Frame.png",
            alt : "kaca pembesar",
            title : "Search Doctor",
            desc : "Choose your doctor from thousands of specialist, general, and trusted hospitals"
        },
    ]

  return (
    <div className='flex items-center flex-col justify-center my-25 '>
        <h1 className='text-[36px] font-bold text-gray-700'>Our services</h1>
        <span className='w-14 h-1 rounded-md bg-black block mt-3 mb-10'></span>
        <p className='text-lg text-[#7D7987] pb-15 text-center'>We provide to you the best choiches for you. Adjust it to your health needs and make sure your undergo treatment <br /> with our highly qualified doctors you can consult with us which type of service is suitable for your health</p>

        

        <ScreenCountainer className={`bg-white p-10 grid grid-cols-3  justify-between gap-10 mt-10`}>
                {
                    dataCard.map((data) => (
                        <div className='w-[350px] h-[350px] shadow-lg rounded-md py-10 px-5 space-y-4'>
                            <img width={90} height={90} src={data.img} alt={data.alt}/>
                            <h1 className='text-2xl font-bold '>{data.title}</h1>
                            <p className='text-[#7D7987]'>{data.desc}</p>

                            
                        </div>
                    ))
                }
                <button className='col-span-3 mx-auto border-[#458FF6] rounded-4xl bg-white'>Learn more</button>
            </ScreenCountainer>
    </div>
  )
}
