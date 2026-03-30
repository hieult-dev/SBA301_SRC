import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
// TODO [EXAM] BƯỚC 1: Đổi tên API import theo đối tượng đề bài
import ShoesAPI from "../api/shoesApi";

// TODO [EXAM] BƯỚC 2: Sửa tên Component (VD: LaptopDetail, BookDetail...)
export default function ShoesDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [shoes, setShoes] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;

        async function fetchShoesDetail() {
            try {
                setLoading(true);
                const response = await ShoesAPI.getById(id);
                // The API might return the object directly or nested in `data` or `content`
                const data = response?.data || response;
                if (!cancelled) {
                    setShoes(data);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err?.response?.data?.message || err?.message || "Failed to fetch details");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchShoesDetail();

        return () => {
            cancelled = true;
        };
    }, [id]);

    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return dateString;
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    if (loading) {
        return <div style={{ padding: 20 }}>Loading...</div>;
    }

    if (error) {
        return <div style={{ padding: 20, color: "red" }}>{error}</div>;
    }

    if (!shoes) {
        return <div style={{ padding: 20 }}>Shoes not found</div>;
    }

    // TODO [EXAM] BƯỚC 3: Đổi tên biến "shoes" ở dưới thành "laptop", "book"... tuỳ ý, và gọi đúng property CategoryName nếu API trả về
    const typeName = shoes.categoryName || shoes.category?.categoryName || shoes.category?.name || "Unknown";

    return (
        <div style={{ padding: "20px 40px" }}>
            <h3 style={{ textTransform: "uppercase", marginBottom: 30 }}>View Details</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 400, margin: "0 auto" }}>
                {/* TODO [EXAM] BƯỚC 4: Map (đổ) lần lượt từng trường dữ liệu vào đây khớp với Yêu cầu xem chi tiết của Đề bài */}
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Shoes Name:</span>
                    <span style={{ flex: 1 }}>{shoes.shoesName}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Manufacturer:</span>
                    <span style={{ flex: 1 }}>{shoes.manufacturer}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Type:</span>
                    <span style={{ flex: 1 }}>{typeName}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Price (đ):</span>
                    <span style={{ flex: 1 }}>{shoes.price}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Production date:</span>
                    <span style={{ flex: 1 }}>{formatDate(shoes.productionDate)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Import Date:</span>
                    <span style={{ flex: 1 }}>{formatDate(shoes.importDate)}</span>
                </div>

                <div style={{ marginTop: 30, textAlign: "center" }}>
                    <button
                        onClick={() => navigate("/")}
                        style={{
                            padding: "6px 30px",
                            fontWeight: 600,
                            borderRadius: 0,
                            border: "1px solid #3d6d99",
                            background: "#e2e2e2",
                            color: "#000",
                            cursor: "pointer"
                        }}
                    >
                        Back
                    </button>
                </div>
            </div>
        </div>
    );
}
