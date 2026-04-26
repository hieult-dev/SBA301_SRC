import React from "react";

export default function Header() {
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    return (
        <div style={{ display: "flex", borderBottom: "1px solid #000" }}>
            <div style={{
                width: 70,
                borderRight: "1px solid #000",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: "bold", padding: "10px 0"
            }}>
                Logo
            </div>
            <div>
                Restaurant Management

            </div>
            <div style={{
                flex: 1, display: "flex", alignItems: "flex-end",
                justifyContent: "flex-end", padding: "10px 20px"
            }}>
                Date: {formattedDate}
            </div>
        </div>
    );
}
