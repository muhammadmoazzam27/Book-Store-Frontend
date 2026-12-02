import React, { useEffect, useState } from 'react'
import { Flex, Space, Table, Tag, Image } from 'antd';
import axios from 'axios';

const VITE_API_URL = import.meta.env.VITE_API_URL

const Products = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("jwt");

  function getAllProducts() {

    setLoading(true);

    axios.get(`${VITE_API_URL}/product/get/all/products`, { headers: { Authorization: `Bearer ${token}` } })

      .then((res) => {

        const { status, data } = res;

        if (status === 200) {
          setProducts(data.products);
          console.log("Products => ", data.products)
        }

      })
      .catch((error) => {
        console.log("Error => ", error)
      })
      .finally(() => {
        setLoading(false);
      })

  }

  useEffect(() => {
    getAllProducts();
  }, [])

  const columns = [
    {
      title: 'Book Cover',
      dataIndex: 'imageUrl',
      render: (imageUrl) => imageUrl ? (
        <Image
          style={{ width: 55, height: 44, borderRadius: 6, objectFit: 'cover' }}
          src={imageUrl}
          alt="Todo Attachment"
        />
      ) : (
        <span className="text-slate-400 text-xs italic bg-gray-50 px-2 py-1 rounded-md border border-gray-100">No Image</span>
      ),
      key: 'imageUrl',
    },
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Author',
      dataIndex: 'author',
      key: 'author',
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
      title: 'Descripion',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="medium">
          <button className='bg-green-900 text-white px-3 py-1 rounded'>Edit</button>
          <button className='bg-red-900 text-white px-3 py-1 rounded'>Edit</button>
        </Space>
      ),
    },
  ];

  const data = [
    {
      id: '1',
      imageUrl: "",
      title: 'HTML',
      author: 'John Brown',
      price: 32,
      stock: 32,
      description: 'New York No. 1 Lake Park',
    }
  ];

  return (
    <div>

      <h1 className='text-3xl text-center mt-3 font-bold'>Products</h1>

      {/* Show all Products */}
      <div className='mx-3 my-5'>
        <Table rowKey={(record) => record.id || record._id} loading={loading} columns={columns} dataSource={products} pagination={{ pageSize: 5 }} scroll={{ x: "max-content" }} />
      </div>

    </div>
  )
}

export default Products