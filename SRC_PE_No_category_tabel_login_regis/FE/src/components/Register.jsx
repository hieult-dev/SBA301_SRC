import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthAPI from '../api/authApi';

export default function Register() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('ROLE_USER');
    
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);
        setLoading(true);

        try {
            await AuthAPI.register({ email, password, role });
            // registration successful
            setSuccess(true);
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setError(err?.response?.data?.message || err?.response?.data || err?.message || 'Registration failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
            <div style={{ width: '450px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Đăng Ký</h2>
                
                {error && <p style={{ color: 'red', marginBottom: '10px', textAlign: 'center' }}>{error}</p>}
                {success && <p style={{ color: 'green', marginBottom: '10px', textAlign: 'center' }}>Đăng ký thành công! Đang chuyển hướng...</p>}

                <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
                            minLength={6}
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            style={{ flex: 1, padding: '6px', border: '1px solid #000', boxSizing: 'border-box' }}
                        />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <label style={{ width: '120px', textAlign: 'right', marginRight: '10px' }}>Vai trò:</label>
                        <select 
                            value={role} 
                            onChange={e => setRole(e.target.value)}
                            style={{ flex: 1, padding: '6px', border: '1px solid #000', boxSizing: 'border-box' }}
                        >
                            <option value="ROLE_USER">User</option>
                            <option value="ROLE_ADMIN">Admin</option>
                        </select>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}>
                        <div style={{ width: '120px', marginRight: '10px' }}></div>
                        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                            <button 
                                type="submit" 
                                disabled={loading || success}
                                style={{ 
                                    padding: '6px 40px', 
                                    cursor: loading || success ? 'not-allowed' : 'pointer',
                                    backgroundColor: '#e5e5e5',
                                    border: '1px solid #4f81bd',
                                    fontWeight: 'bold'
                                }}
                            >
                                {loading ? 'Đang xử lý...' : 'Đăng Ký'}
                            </button>
                        </div>
                    </div>
                </form>

                <div style={{ marginTop: '30px', textAlign: 'center' }}>
                    Đã có tài khoản? <span onClick={() => navigate('/login')} style={{ cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' }}>Đăng nhập</span>
                </div>
            </div>
        </div>
    );
}
