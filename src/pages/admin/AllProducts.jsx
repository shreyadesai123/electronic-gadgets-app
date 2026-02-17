import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { HiPencilSquare } from 'react-icons/hi2';
import { TbTrashXFilled } from 'react-icons/tb';
import { Link } from 'react-router-dom';

function AllProducts({ baseURL }) {
    const [products, setProducts] = useState([]);
    function loadData() {
        axios.get(baseURL+ "/Products")
            .then((res) => {
                console.log(res.data);
                setProducts(res.data)
            }).catch((err) => console.log(err))
    }
    useEffect(() => {
        loadData();
    }, []);
    return (
        <div className='container'>
            <div className="d-flex justify-content-between my-3">
                <h4>Products</h4>
                <Link to={"/admin/addproduct"} className="btn btn-primary">Add Product</Link>
            </div>
            <div className="table-responsive p-4 pt-2">
                <table className="table table-striped table-hover my-2">
                    <thead>
                        <tr className='text-white bg-dark' 
                        // style={{backgroundColor: "rgb(44, 44, 110)"}}
                        >
                            <th>#</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Category</th>
                            <th>Brand</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((item, index) => (
                            <tr key={index} style={{backgroundColor: "rgba(223, 239, 251, 0.31)"}}>
                                <th className='my-5'>{index + 1}</th>
                                <td className='p-1'>
                                    <img src={item.img} alt="" style={{ width: "90px", height: "90px", objectFit: "contain" }} />
                                </td>
                                <td className='pt-3'>{item.name}</td>
                                <td className='pt-3'>{item.price}</td>
                                <td className='pt-3'>{item.category}</td>
                                <td className='pt-3'>{item.brand}</td>
                                <td className='pt-3'>
                                    <Link to={`/admin/addproducts/${item.id}`} className='btn btn-primary btn-md m-1'>
                                     <HiPencilSquare className='fs-5 text-white mb-1'/>
                                     </Link>
                                    <button onClick={() => handleDelete(item.id)} className='btn btn-danger btn-md m-1'>
                                        <TbTrashXFilled className='fs-5 text-white mb-1'/>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default AllProducts;