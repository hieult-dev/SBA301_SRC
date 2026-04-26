import React from 'react';
import { Navigate } from 'react-router-dom';

const AuthGuard = ({ children }) => {
    // Basic check for token in localStorage
    const token = localStorage.getItem('token');
    
    if (!token) {
        // If no token exists, redirect to login page
        return <Navigate to="/login" replace />;
    }

    // If logged in, render the protected component
    return children;
};

export default AuthGuard;
