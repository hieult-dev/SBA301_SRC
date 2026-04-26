import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthAPI from '../api/authApi';

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const response = await AuthAPI.login({ email, password });
            
            // Backend returns { token, expireIn }
            if (response && response.token) {
                localStorage.setItem('token', response.token);
                localStorage.setItem('username', email); // store username for Header
                // navigate immediately to manager
                navigate('/manager');
                window.location.reload(); // To update Header state
            } else {
                setError('Login failed, no token received.');
            }
        } catch (err) {
            setError(err?.response?.data || err?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
            <div style={{ width: '450px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Đăng Nhập</h2>
                
                {error && <p style={{ color: 'red', marginBottom: '10px', textAlign: 'center' }}>{error}</p>}

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <label style={{ width: '120px', textAlign: 'right', marginRight: '10px' }}>Email:</label>
                        <input 
                            type="email" 
                            required 
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            style={{ flex: 1, padding: '6px', border: '1px solid #000', boxSizing: 'border-box' }}
                        />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <label style={{ width: '120px', textAlign: 'right', marginRight: '10px' }}>Mật khẩu:</label>
                        <input 
                            type="password" 
                            required 
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            style={{ flex: 1, padding: '6px', border: '1px solid #000', boxSizing: 'border-box' }}
                        />
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}>
                        <div style={{ width: '120px', marginRight: '10px' }}></div>
                        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                            <button 
                                type="submit" 
                                disabled={loading}
                                style={{ 
                                    padding: '6px 40px', 
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                    backgroundColor: '#e5e5e5',
                                    border: '1px solid #4f81bd',
                                    fontWeight: 'bold'
                                }}
                            >
                                {loading ? 'Đang xử lý...' : 'Đăng Nhập'}
                            </button>
                        </div>
                    </div>
                </form>

                <div style={{ marginTop: '30px', textAlign: 'center' }}>
                    Bạn chưa có tài khoản? <span onClick={() => navigate('/register')} style={{ cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' }}>Đăng ký</span>
                </div>
            </div>
        </div>
    );
}
