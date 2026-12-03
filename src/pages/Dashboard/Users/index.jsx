import React, { useEffect, useState } from 'react';
import { Flex, Space, Table, Tag } from 'antd';
import axios from 'axios';

const VITE_API_URL = import.meta.env.VITE_API_URL

const Users = () => {

  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const getAllUsers = () => {

    setLoading(true);

    const token = localStorage.getItem("jwt");

    axios.get(`${VITE_API_URL}/auth/get/all/users`, { headers: { Authorization: `Bearer ${token}` } })

      .then((res) => {
        const { status, data } = res;
        if (status) {
          setAllUsers(data.allUsers);
          console.log("Users", data.allUsers)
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
    getAllUsers();
  }, [])

  const columns = [
    {
      title: 'Full Name',
      dataIndex: 'fullName',
      key: 'fullName',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      render: (status) => {
        let color = "green"
        if (status === "Active") {
          color = "darkgreen"
        }
        if (status === "In Active") {
          color = "red"
        }
        return <Tag color={color}>{status}</Tag>
      },
      key: 'status',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      render: (role) => {
        let color = "green"
        if (role === "Customer") {
          color = "green"
        }
        if (role === "Admin") {
          color = "purple"
        }
        if (role === "Super Admin") {
          color = "blue"
        }
        return <Tag color={color}>{role}</Tag>
      },
      key: 'role',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space>
          <button className='bg-green-900 text-white py-1 px-3 rounded transition hover:bg-green-950'>Edit</button>
          <button className='bg-red-800 text-white py-1 px-3 rounded transition hover:bg-red-900'>Delete</button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h1 className='text-3xl text-center mt-3 font-bold'>Users</h1>

      <div>
        <Table columns={columns} dataSource={allUsers} loading={loading} pagination={{ pageSize: 5 }} scroll={{ x: "max-content" }} />
      </div>
    </div>
  )
}

export default Users