import { Table } from 'antd';
import React, { useEffect, useState } from 'react'
import supabase from '../utils/supabase';

const Product = () => {

const colums = [
    {
    title: 'NO',
    dataIndex: '',
    key: 'no',
    render: (_, __, index) => <p>
      {
        index+1
      }
    </p>
  },
  {
    title: 'Name Products',
    dataIndex: 'nama_product',
    key: 'nama_product'
  },
   {
    title: 'Stock',
    dataIndex: 'stock',
    key: 'stock'
  },
   {
    title: 'Price',
    dataIndex: 'price',
    key: 'price'
  },
   {
    title: 'Status Product',
    dataIndex: 'status_product',
    key: 'status_product',
    render: (status) => <p>
      {
        status ? "Tersedia" : "Tidak Tersedia"
      }
    </p>
  },
];

const fetchData = async () => {
  const {data, error} = await supabase.from('products').select('*');
  if(error){
    console.error(error.message)
  } else {
    setData(data)
  }
};

const [data, setData] = useState([])
useEffect(() => {
  fetchData()

  setIsOpen(false)
  from.resetFields()

const handleUpdate = ( record ) => {
  setIsOPen(true)

  form.setFieldValue({
    nameProduct: 
  })
}

}, [])

  return (
    <div>
      <Table
        columns={colums}
        dataSource={data}
      />
    </div>
  )
}

export default Product