import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Signup() {
    const [values, setValues] = useState({
        name: '',
        email: '',
        password: ''
    });
    const navigate = useNavigate();

    const handleInput = (event) => {
        setValues(prev => ({ ...prev, [event.target.name]: event.target.value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        axios.post('http://localhost:8081/signup', values)
            .then(res => {
                if (res.data.Status === "Success") {
                    navigate('/login');
                } else {
                    alert("Error signing up");
                }
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="login-container" style={{ padding: '4rem', color: '#fff', textAlign: 'center' }}>
            <div className="receipt-card" style={{ maxWidth: '400px', margin: 'auto', background: '#fff', color: '#000' }}>
                <h2>Sign Up</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" name="name" onChange={handleInput} required />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" onChange={handleInput} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" onChange={handleInput} required />
                    </div>
                    <button type="submit" className="place-order-btn">Register</button>
                    <p>Already have an account? <Link to="/login">Log in</Link></p>
                </form>
            </div>
        </div>
    );
}

export default Signup;