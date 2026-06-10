import React, { useEffect, useState } from 'react'

const CardPost = () => {
    const [data, SetData]= useState([]);

    const fetchApi = async () => {
        try {
            await fetch(`https://jsonplaceholder.typicode.com/posts`)
            .then(res => res.json())
            .then(e => SetData(e))
        } catch (error) {
            console.error(error.message)
        }
        
    }

    useEffect(() => {
        fetchApi()
    },[])

  return (
    <div className='w-full h-full grid grid-cols-3 justify-between p-20 gap-20 text-start'>
        {
            data.map((data) => (
                <div className='w-[350px] space-y-5 p-5 border-gray-400 rounded-md shadow-md hover:shadow-xl'>
                    <h1 className='text-xl text-gray-600 font-bold'>{data.title}</h1>
                    <p className='text-base text-gray-500'>{data.body}</p>
                    <a href="" className='text-blue-600'>Read more →</a>
                </div>
            ))
        }
    </div>
  )
}

export default CardPost