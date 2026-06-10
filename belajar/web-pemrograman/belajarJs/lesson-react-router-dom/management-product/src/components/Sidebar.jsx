import { HomeOutlined, ProductOutlined, UserOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [togle, setTogle] = useState(false)


  const items = [
    {
      key : "/", 
      icon:<HomeOutlined />,
      label:"Home"
    },
    {
      key: "/product", 
      icon:<ProductOutlined />,
      label:"Product"
    },
    {
      key : "/profile", 
      icon:<UserOutlined />,
      label:"Profile"
    },
    
  ];

  return (
    <div className={`${togle ? 'w-[80px]' : 'w-[200px]'} h-full bg-[#001529] `}>
      <div className='w-full h-auto text-center py-5 '>
        <h1 onClick={() => setTogle(!togle)} className='text-gray-50 hover:cursor-pointer font-bold text-shadow-md'>
          {
            togle ? 'GS' : 'Ghania Shop'
          }
        </h1>
        
      </div>

      <Menu 
      theme='dark'
      mode='inline'
      inlineCollapsed={togle}
      items={items}
      defaultSelectedKeys={["/"]}
      selectedKeys={[location.pathname]}
      onClick={({key}) => navigate(key)}
      />


    </div>
  )
}

export default Sidebar