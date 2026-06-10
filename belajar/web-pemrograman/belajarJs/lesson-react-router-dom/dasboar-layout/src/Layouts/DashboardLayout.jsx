import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const DashboardLayout = () => {
  return (
    <div className='w-screen h-screen flex'>
        {/* sidebar */}

        <div className='w-[200px] h-full bg-indigo-500 flex flex-col items-center p-5'>
            <img src="/public/vite.svg" alt="logo vite" className='w-[40px] h-[40px]' />
            <div className='w-full mt-20 items-center flex flex-col gap-5'>
              <Link to={'/'} className='w-full text-center py-2 border rounded-md bg-white'  >
                Home
              </Link>

              <Link to={'/product'} className='w-full text-center border rounded-md bg-white py-2'>
                Product
              </Link>
                
              <Link to={'/profile'} className='w-full text-center border rounded-md bg-white py-2'>
                Profile

              </Link>
            </div>
        </div>

        {/* content page */}
        
        <div className='flex-1 w-full h-full'>
          <div className='w-full py-7 px-5 bg-gray-200 flex items-center justify-between'>
            <h1>Hallo musafaa</h1>
          </div>
          <Outlet/>
        </div>
    </div>
  )
}

export default DashboardLayout