import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './styles/App.css';

function Login({ setMode }) {
    const [values, setValues] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleInput = (event) => {
        setValues(prev => ({ ...prev, [event.target.name]: event.target.value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        // Sending data to our Node.js Backend
        axios.post('http://localhost:8081/login', values)
            .then(res => {
                if (res.data.Status === "Success") {
                    // Save user info to localStorage (Session)
                    localStorage.setItem("userRole", res.data.role);
                    localStorage.setItem("userName", res.data.name);
                    localStorage.setItem("userId", res.data.id);
                    
                    // Redirect based on role
                    if(res.data.role === 'admin') {
                        navigate('/admin'); // We will build this later
                    } else {
                        // Set "Dine-in" or "Delivery" logic here if you want, or just go Home
                        setMode('delivery'); 
                        navigate('/'); 
                    }
                }
            })
            .catch(err => {
                console.log(err);
                setError("Invalid Email or Password");
            });
    };

    return (
        <div className="login-container" style={{ padding: '4rem', color: '#fff', textAlign: 'center' }}>
            <div className="receipt-card" style={{ maxWidth: '400px', margin: 'auto', background: '#fff', color: '#000' }}>
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" onChange={handleInput} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" onChange={handleInput} required />
                    </div>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <button type="submit" className="place-order-btn">Log in</button>
                    <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
                </form>
            </div>
        </div>
    );
}

export default Login;