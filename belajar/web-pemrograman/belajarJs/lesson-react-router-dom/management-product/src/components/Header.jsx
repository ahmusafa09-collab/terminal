import { SettingOutlined, UserOutlined } from '@ant-design/icons'
import { Dropdown } from 'antd'
import React from 'react'

const Header = () => {

const items = [
    {
        key: 1,
        label: "Profile",
        icon: <UserOutlined/>
    },
       {
        key: 2,
        label: "Keluar",
        icon: <SettingOutlined/>
    },
    
]

  return (
    <div className='w-full p-5 shadow-md bg-white flex justify-between items-center'>
        <h1 className='text-xl font-bold text-gray-700'>
            Ghania Dashboard 
        </h1> 
        <Dropdown menu={{items}} placement='bottom' >
          <h1 className='cursor-pointer'>
            Musafa
          </h1>
        </Dropdown>
    </div>
  )
}

export default Header