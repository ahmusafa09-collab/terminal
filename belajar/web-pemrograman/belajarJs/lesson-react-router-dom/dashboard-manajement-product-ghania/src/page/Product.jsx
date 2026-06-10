import { Button, Form, Input, InputNumber, Modal, Select, Table } from 'antd';
import React, { useEffect, useState } from 'react'
import supabase from '../utils/supabase';
import { Option } from 'antd/es/mentions';
import { UploadOutlined } from '@ant-design/icons';

const Product = () => {
  const [ data, setData ] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [ form ] = Form.useForm();
  const [edit, setEdit] = useState(false)
  const [selected, setSelected] = useState (null)
  const [pagination, setPagination] = useState({
    pageSize: 10,
    page: 1
  })

  const columns = [
    {
      title: 'No',
      dataIndex: '',
      key: 'no',
      render: ( _, __, i ) => <p>{ (pagination.page - 1 ) * pagination.pageSize + i + 1}</p>
    },
    {
      title: 'Name Product',
      dataIndex: 'nama_product',
      key: 'nama_product',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      key: 'stock',
    },
    {
      title: 'Status Product',
      dataIndex: 'status_product',
      key: 'status_product',
      render: (status) => <p>{ status ? "Tersedia" : "Belum Tersedia" }</p>
    },
    {
      title: "Action",
      key: 'action',
      width:100,
      render: (data) => (
        <div className='flex items-center gap-3'>
          <Button onClick={() => handleUpdated(data)} type='primary' >
            Edit
          </Button>
          <Button 
            danger 
            type='primary' 
            onClick={() => handleDeleted(data.id)}
          >
            Deleted
          </Button>
        </div>
      )
    }
  ];
   console.log(data)

  const fetchData = async () => {
    const { data, error } = await supabase.from('products').select("*");

    if(error) {
      console.error(error.message);
    } else {
      setData(data)
    }
  };

  const handleDeleted = async (id) => {
    if(!confirm('are you sure, delete this data ?')) return; 

    const { error } = await supabase.from('products').delete().eq("id", selected.id);

    if(error) {
      console.error(error.message);
    } else {
      fetchData();
      alert('data delete succresfully')
    }
  };

  const handleSubmit = async (values) => {
    const payload = {
      nama_product: values.namaProduct,
      price: values.priceProduct,
      stock: values.stockProduct,
      status_product: values.statusProduct,
    };

    let query;
    

    if (edit) {
      query = await supabase.from('products').update(payload).eq ("id", selected.id)
    } else {
      query = await supabase.from('products').insert(payload);
    }

    const { error } = query;


    if(error) {
      console.error(error.message);
    } else {
      fetchData();
    }

    setIsOpen(false);
    setEdit(false)
    form.resetFields()
  };

  const handleUpdated = (record) =>{
    setIsOpen(true);
    setSelected(record);
    setEdit(true);
    

    form.setFieldsValue({
      nameProduct: record.nama_product,
      priceProduct: record.price,
      stockProduct: record.stock,
      statusProduct: record.status,
    });
  };

  useEffect(() => {
    fetchData();
  }, [])

  return (
    <div>
      <div className='w-full flex items-center justify-between mb-5'>
        <h1 className='text-lg text-gray-700 font-semibold' >Table Product</h1>
        <Button 
          variant='outlined'
          color='primary'
          onClick={() => setIsOpen(true)}
        >
          create product
        </Button>
      </div>
      <Table
        dataSource={data}
        columns={columns}
        pagination= {{
          current: pagination.page,
          pageSize: pagination.pageSize,
          onChange: (page, pageSize) => setPagination({page : page, pageSize})
        }}
      /> 

      <Modal
        open={isOpen} 
        onOk={() => form.submit()}
        onCancel={() => {
          setIsOpen(false)
        }}
        okText='submit'
      >
        <Form
          form={form}
          onFinish={handleSubmit}
          layout='vertical'
        >
          {/* input name product */}
          <Form.Item
            name={'nameProduct'}
            label="Name Product"
            rules={[{
              required: true,
              message: "input product can not be blank"
            }]}
          >
            <Input 
              placeholder='input name product'
            />
          </Form.Item>

          {/* input price */}
          <Form.Item
            name={'priceProduct'}
            label="Price Product"
            rules={[{
              required: true,
              message: "input price product can not be blank"
            }]}
          >
            <InputNumber 
              min={0} 
              style={{
                width: '100%'
              }}
              placeholder='input price'
            />
          </Form.Item>

          {/* input stock */}
          <Form.Item
            name={'stockProduct'}
            label="Stock Product"
            rules={[{
              required: true,
              message: "input stock product can not be blank"
            }]}
          >
            <InputNumber 
              min={0} 
              style={{
                width: '100%'
              }}
              placeholder='input stock product'
            />
          </Form.Item>

          {/* select status product */}
          <Form.Item
            label="Satus Product"
            name={'statusProduct'}
            rules={[{
              required: true,
              message: "select status product can not be blank"
            }]}
          >
            <Select
              placeholder="select status product"
            >
              <Select.Option
                value={true}
              >
                Tersedia
              </Select.Option>
              <Select.Option
                value={false}
              >
                Belum Tersedia
              </Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default Product