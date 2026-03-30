import React from "react";

export default function MessageModal({ isOpen, title, message, onClose }) {
    if (!isOpen) return null;

    return (
        <div style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 9999
        }}>
            <div style={{
                background: "white",
                border: "1px solid #000",
                width: 500,
                padding: 0,
            }}>
                <div style={{ textAlign: "center", fontWeight: "bold", padding: "16px", fontSize: "16px", background: "#f5f5f5", borderBottom: "1px solid #ddd" }}>
                    {title || "Notification"}
                </div>
                <div style={{ padding: "30px", textAlign: "center", fontSize: "16px" }}>
                    {message}
                </div>
                <div style={{ display: "flex", justifyContent: "center", padding: "10px 0 30px" }}>
                    <button
                        onClick={onClose}
                        style={{ width: 120, padding: "8px 0", background: "#d9d9d9", border: "none", cursor: "pointer", fontSize: "16px", color: "#000" }}
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
