import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../components/styles/App.css';

function Admin() {
    const [data, setData] = useState([]);
    const [newItem, setNewItem] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Burgers',
        file: null
    });
    
    // Fetch Menu on Load
    useEffect(() => {
        axios.get('http://localhost:8081/menu')
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    }, []);

    // Handle Form Input
    const handleInput = (e) => {
        setNewItem({...newItem, [e.target.name]: e.target.value});
    };

    // Handle File Input
    const handleFile = (e) => {
        setNewItem({...newItem, file: e.target.files[0]});
    };

    // SUBMIT: Create New Item
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', newItem.name);
        formData.append('description', newItem.description);
        formData.append('price', newItem.price);
        formData.append('category', newItem.category);
        formData.append('image', newItem.file);

        axios.post('http://localhost:8081/create', formData)
            .then(res => {
                if(res.data.Status === "Success") {
                    window.location.reload();
                } else {
                    alert("Error adding item");
                }
            })
            .catch(err => console.log(err));
    };

    // DELETE Item
    const handleDelete = (id) => {
        axios.delete('http://localhost:8081/delete/' + id)
            .then(res => {
                if(res.data.Status === "Success") {
                    window.location.reload();
                }
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="menu-container" style={{paddingTop: '100px', color: 'white'}}>
            <h2 style={{textAlign:'center'}}>Admin Dashboard</h2>
            
            {/* ADD ITEM FORM */}
            <div className="receipt-card" style={{maxWidth: '500px', margin: '20px auto', background:'white', color:'black'}}>
                <h3>Add New Food</h3>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="name" placeholder="Name" onChange={handleInput} required style={{display:'block', width:'100%', marginBottom:'10px'}}/>
                    <input type="text" name="description" placeholder="Description" onChange={handleInput} required style={{display:'block', width:'100%', marginBottom:'10px'}}/>
                    <input type="number" name="price" placeholder="Price" onChange={handleInput} required style={{display:'block', width:'100%', marginBottom:'10px'}}/>
                    <select name="category" onChange={handleInput} style={{display:'block', width:'100%', marginBottom:'10px'}}>
                        <option value="Burgers">Burgers</option>
                        <option value="Pizza">Pizza</option>
                        <option value="Platters">Platters</option>
                    </select>
                    <input type="file" onChange={handleFile} required style={{display:'block', width:'100%', marginBottom:'10px'}}/>
                    <button type="submit" className="place-order-btn">Add Item</button>
                </form>
            </div>

            {/* MANAGE ITEMS LIST */}
            <div className="menu-grid">
                {data.map((item, index) => (
                    <div className="menu-card" key={index} style={{background: 'rgba(255,255,255,0.1)'}}>
                        {/* Show Image from Backend */}
                        <img src={`http://localhost:8081/images/` + item.image} alt="" style={{width:'100%', height:'150px', objectFit:'cover'}}/>
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <p>${item.price}</p>
                        <button onClick={() => handleDelete(item.id)} style={{background:'red', color:'white', border:'none', padding:'5px 10px', cursor:'pointer'}}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Admin;