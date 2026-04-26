import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();
    const today = new Date();
    
    // Format date as DD-MM-YYYY
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${today.getFullYear()}`;
    const isLoggedIn = !!localStorage.getItem('token');
    const username = localStorage.getItem('username') || "Khách";

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        navigate('/');
    };

    return (
        <div style={{ display: "flex", borderBottom: "1px solid #000", justifyContent: "space-between" }}>
            <div style={{ display: "flex" }}>
                <div style={{ 
                    width: 70, 
                    borderRight: "1px solid #000", 
                    display: "flex", alignItems: "center", justifyContent: "center", 
                    fontWeight: "bold", padding: "10px 0" 
                }}>
                    Logo
                </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", padding: "10px" }}>
                {isLoggedIn && (
                    <table style={{ borderCollapse: "collapse", fontSize: "14px", fontFamily: "sans-serif" }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: "4px 8px" }}>
                                    Chào &lt;{username}&gt;
                                </td>
                                <td style={{ padding: "4px 8px" }}>
                                    <span 
                                        onClick={handleLogout} 
                                        style={{ color: "#0056b3", textDecoration: "underline", cursor: "pointer" }}
                                    >
                                        đăng xuất
                                    </span>
                                </td>
                            </tr>
                            <tr>
                                <td style={{ padding: "4px 8px" }}>
                                    Ngày:
                                </td>
                                <td style={{ padding: "4px 8px" }}>
                                    {formattedDate}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                )}
                {!isLoggedIn && (
                    <table style={{ borderCollapse: "collapse", fontSize: "14px", fontFamily: "sans-serif" }}>
                        <tbody>
                            <tr>
                                <td colSpan="2" style={{ padding: "4px 8px", textAlign: "center" }}>
                                    <span 
                                        onClick={() => navigate('/login')} 
                                        style={{ color: "#0056b3", textDecoration: "underline", cursor: "pointer", marginRight: "10px" }}
                                    >
                                        đăng nhập
                                    </span>
                                    |
                                    <span 
                                        onClick={() => navigate('/register')} 
                                        style={{ color: "#0056b3", textDecoration: "underline", cursor: "pointer", marginLeft: "10px" }}
                                    >
                                        đăng ký
                                    </span>
                                </td>
                            </tr>
                            <tr>
                                <td style={{ padding: "4px 8px" }}>
                                    Ngày:
                                </td>
                                <td style={{ padding: "4px 8px" }}>
                                    {formattedDate}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
