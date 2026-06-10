import React from 'react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const Home = () => {

  const data = [

    {
      key : 1,
      Product : "bang bang",
      stock : 10
    },
    {
      key : 2,
      Product : "mochi",
      stock : 19
    },
    {
      key : 3,
      Product : "pilus",
      stock : 12
    },
    {
      key : 4,
      Product : "nabati",
      stock : 10
    },
    {
      key : 5,
      Product : "apa lah",
      stock : 13
    },
    
  ]

  return (
    <div className='p-5 w-full bg-blue-300/30 rounded-md'>
         <h2 className='text-lg font-semibold text-gray-400 mb-5'>
          Product
         </h2>
      <ResponsiveContainer width={'100%'} height={300} >
        <BarChart
         data={data}
    >
      <XAxis dataKey={'Product'}/>
      <YAxis/>
      <Tooltip/>

      <Bar dataKey="stock" fill="#8884d8" />
      
    </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default Home