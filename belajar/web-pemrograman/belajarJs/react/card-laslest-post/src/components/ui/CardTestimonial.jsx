import React from 'react'

export const CardTestimonial = ({src, alt, name, addres, paragraft}) => {
  return (
    <div className='w-[350px] h-[220px] flex flex-col gap-5 p-10 border-gray-200 rounded-md'>
      <div className='flex gap-5 items-center'>
        <img className='h-[80px] w-[80px] border-red-400 rounded-3xl' src={src} alt={alt} />
        <div className='flex flex-col gap-5'>
          <h1 className='font-bold '>{name}</h1>
          <p className='text-gray-500'>{addres}</p>
        </div>
      </div>
      <p>{paragraft}</p>
    </div>
  )
}
