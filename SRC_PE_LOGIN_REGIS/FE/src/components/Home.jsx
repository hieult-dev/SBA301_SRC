import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '10px 20px', display: "flex", gap: "20px" }}>
                <span 
                    onClick={() => navigate('/')} 
                    style={{ color: "#0056b3", textDecoration: "underline", cursor: "pointer", fontSize: "16px" }}
                >
                    Trang Chủ
                </span>
                <span 
                    onClick={() => navigate('/manager')} 
                    style={{ color: "#0056b3", textDecoration: "underline", cursor: "pointer", fontSize: "16px" }}
                >
                    Danh Sách Khách Hàng
                </span>
            </div>

            <div style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                minHeight: '60vh'
            }}>
                <span style={{ fontSize: '18px', color: '#000' }}>
                    Chào mừng bạn đến với hệ thống quản lý khách hàng!
                </span>
            </div>
        </div>
    );
}
