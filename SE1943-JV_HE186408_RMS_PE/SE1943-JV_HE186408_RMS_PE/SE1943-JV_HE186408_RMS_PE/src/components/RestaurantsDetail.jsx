import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import RestaurantsAPI from "../api/restaurantApi"

export default function RestaurantsDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [restaurants, setRestaurants] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;

        async function fetchrestaurantsDetail() {
            try {
                setLoading(true);
                const response = await RestaurantsAPI.getById(id);
                // The API might return the object directly or nested in `data` or `content`
                const data = response?.data || response;
                if (!cancelled) {
                    setRestaurants(data);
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

        fetchrestaurantsDetail();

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

    if (!restaurants) {
        return <div style={{ padding: 20 }}>restaurants not found</div>;
    }

    const typeName = restaurants.categoryName || restaurants.category?.categoryName || restaurants.category?.name || "Unknown";

    return (
        <div style={{ padding: "20px 40px" }}>
            <h3 style={{ textTransform: "uppercase", marginBottom: 30 }}>View Details</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 400, margin: "0 auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Restaurants Name:</span>
                    <span style={{ flex: 1 }}>{restaurants.restaurantName}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Owner Name:</span>
                    <span style={{ flex: 1 }}>{restaurants.ownerName}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Category Name:</span>
                    <span style={{ flex: 1 }}>{restaurants.categoryName}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Price range (đ):</span>
                    <span style={{ flex: 1 }}>{restaurants.priceFrom} - {restaurants.priceTo}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Address:</span>
                    <span style={{ flex: 1 }}>{restaurants.address}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Open date:</span>
                    <span style={{ flex: 1 }}>{restaurants.openDate}</span>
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
