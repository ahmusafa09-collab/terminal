import React from 'react'
import { CardTestimonial } from '../ui/CardTestimonial'

const TestimonialSection = () => {

  const dataUser = [
    {
      img : "/public/poto.png",
      name : "Viezh Robert",
      addres : "warsaw, Jawa",
      paragraft : "Lorem ipsum dolor, sit amet consectetur adipisicing elit. <br /> Doloremque, iste temporibus voluptatem quod ad vero veritatis? Laborum, minus.",
      alt : "user robert"
    },
    {
      img : "/public/poto.png",
      name : "Shanxi, China",
      addres : "Shanxi, China",
      paragraft : "“I like it because I like to travel far and still can connect with high speed.”.",
      alt : "user Yessica"
    },
    {
      img : "/public/poto.png",
      name : "Kim Young Jou",
      addres : "Seoul, South Korea",
      paragraft : "“This is very unusual for my business that currently requires a virtual private network that has high security.”.",
      alt : ""
    }
  ]

  return (
    <div className='w-full py-10 text-center space-y-5'>
      <h1 className='text-[#0B132A] font-semibold text-[35px]'>Trusted by thousand of happy customer</h1>
      <p className=' text-[#4F5656]'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloremque, iste temporibus voluptatem quod ad vero veritatis? Laborum, minus.</p>

      <div className='w-full flex items-center justify-between mt-20 text-start'>
        {
          dataUser.map((data) => (
            <CardTestimonial
              src={data.img}
              alt={data.alt}
              name={data.name}
              addres={data.addres}
              paragraft={data.paragraft}
            />
          ))
        }
      </div>
      <div>
        <button className=''><img className='bg-black' src="/public/Vector.jpg" alt="" /></button>
      </div>
    </div>
  )
}

export default TestimonialSection