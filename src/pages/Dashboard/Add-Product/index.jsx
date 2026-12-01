import { useState } from 'react';
import { Button, Col, Form, Input, InputNumber, Row, Select } from 'antd'
import "@/utils/global"
import axios from 'axios';

const { Item } = Form;
const { Option } = Select;

const initialState = {
    title: "",
    author: "",
    stock: null,
    price: null,
    description: "",
    category: ""
}

const VITE_API_URL = import.meta.env.VITE_API_URL

const AddProduct = () => {

    const [state, setState] = useState(initialState);
    const [loading, setLoading] = useState(false);
    const [imageFile, setImageFile] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setState((s) => ({ ...s, [name]: value }))
    }

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file)
        }
    }

    const handleSubmit = () => {

        const { title, author, stock, price, description, category } = state;

        if (title.length < 3 || title.trim() === "") {
            return toastify("Book Title must at least 3 chars!", "error")
        }

        if (author.length < 3 || author.trim() === "") {
            return toastify("Author name must at least 3 chars!", "error")
        }

        if (stock === null || stock === undefined || Number.isNaN(stock) || stock < 5) {
            return toastify("Stock quantity greater than 5!", "error")
        }

        if (price === null || price === undefined || Number.isNaN(price) || price < 5) {
            return toastify("Product price greater than 5!", "error")
        }

        if (!category || category.trim() === "") {
            return toastify("Select at least one book category!", "error")
        }

        if (imageFile === null || imageFile === undefined) {
            return toastify("Select an image for book cover!", "error")
        }

        if (description.length < 6 || description.trim() === "") {
            return toastify("Description must at least 6 chars!", "error")
        }

        const productData = { title, author, stock, price, description, category };

        const formData = new FormData();

        for (const [key, value] of Object.entries(productData)) {
            formData.append(key, value)
        }

        formData.append("imageFile", imageFile);

        setLoading(true);

        const token = localStorage.getItem("jwt");

        axios.post(`${VITE_API_URL}/product/create-product`, formData, { headers: { Authorization: `Bearer ${token}` } })

            .then((res) => {
                const { status, data } = res;
                if (status === 201) {
                    toastify(data.message || "Product created successfully", "success")
                    console.log("Product => ", data.product);
                }
            })
            .catch((error) => {
                if (error?.response?.status === 401) {
                    toastify(error?.response?.data.message || "Access denied !", "error");
                }
                if (error?.response?.status === 400) {
                    toastify(error?.response?.data?.message || "Please fill the all fields!", "error");
                }
                if (error?.response?.status === 500) {
                    toastify(error?.response?.data?.message || "Internal server error!", "error");
                }
                console.error("Error => ", error);
            })
            .finally(() => {
                setLoading(false);
            })

        return setState(initialState);


    }

    return (
        <div className='flex justify-center px-2 py-4'>
            <div className='sm:p-3 md:p-5 lg:p-5 lg:w-160 border border-gray-200 rounded-2xl'>
                <div className='mb-6 bg-blue-950 text-white py-3 rounded-2xl'>
                    <h1 className='text-2xl font-bold text-center mb-2'>Add New Book</h1>
                    <p className='text-center font-semibold'>Publish a new book in your store.</p>
                </div>
                <div className='px-2'>
                    <Form layout="vertical">
                        <Row gutter={16}>
                            <Col xs={24} sm={24} md={12} lg={12}>
                                <Item label="Book Title" required>
                                    <Input type="text" size="large" placeholder="Enter a book title" name="title" onChange={handleInputChange} />
                                </Item>
                            </Col>
                            <Col xs={24} sm={24} md={12} lg={12}>
                                <Item label="Author Name" required>
                                    <Input type="text" size="large" placeholder="Enter a author name" name="author" onChange={handleInputChange} />
                                </Item>
                            </Col>
                            <Col xs={24} sm={24} md={12} lg={12}>
                                <Item label="Stock" required>
                                    <InputNumber min={0} size="large" placeholder="10" name="stock" onChange={(stock) => setState((s) => ({ ...s, stock }))} />
                                </Item>
                            </Col>
                            <Col xs={24} sm={24} md={12} lg={12}>
                                <Item label="Price" required>
                                    <InputNumber min={0} size="large" placeholder="$12.99" name="price" onChange={(price) => setState((s) => ({ ...s, price }))} />
                                </Item>
                            </Col>
                            <Col xs={24} sm={24} md={12} lg={12}>
                                <Item label="Category" required>
                                    <Select size="large" placeholder="Select a category" name="category" onChange={(category) => setState((s) => ({ ...s, category }))}>
                                        <Option value="programming">Programming</Option>
                                        <Option value="fiction">Fiction</Option>
                                        <Option value="novel">Novel</Option>
                                        <Option value="non-fiction">Non-Fiction</Option>
                                    </Select>
                                </Item>
                            </Col>
                            <Col xs={24} sm={24} md={12} lg={12}>
                                <Item label="Image ( cover image )" required>
                                    <Input type="file" accept='image/*' size="large" placeholder="Upload a file" className="w-full cursor-pointer text-sm text-gray-600 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-950 file:text-white hover:file:bg-blue-900" onChange={handleImageChange} />
                                </Item>
                            </Col>
                            <Col span={24}>
                                <Item label="Descritpion" required>
                                    <Input.TextArea size="large" placeholder="Enter a description..." name="description" onChange={handleInputChange} />
                                </Item>
                            </Col>
                            <Col span={24}>
                                <Button type='primary' block size='large' htmlType='submit' loading={loading} onClick={handleSubmit}>Publish Book</Button>
                            </Col>
                        </Row>
                    </Form>
                </div>
            </div>
        </div>
    )
}

export default AddProduct;