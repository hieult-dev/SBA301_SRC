import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import TourAPI from "../api/tourApi";

export default function TourDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [tour, setTour] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;

        async function fetchTourDetail() {
            try {
                setLoading(true);
                const response = await TourAPI.getById(id);
                const data = response?.data || response;
                if (!cancelled) {
                    setTour(data);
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

        fetchTourDetail();

        return () => {
            cancelled = true;
        };
    }, [id]);

    if (loading) {
        return <div style={{ padding: 20 }}>Loading...</div>;
    }

    if (error) {
        return <div style={{ padding: 20, color: "red" }}>{error}</div>;
    }

    if (!tour) {
        return <div style={{ padding: 20 }}>Tour not found</div>;
    }

    return (
        <div style={{ padding: "20px 40px" }}>
            <h3 style={{ textTransform: "uppercase", marginBottom: 30 }}>View Details</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 400, margin: "0 auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Tour Name:</span>
                    <span style={{ flex: 1 }}>{tour.tourName}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Destination:</span>
                    <span style={{ flex: 1 }}>{tour.destination}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ textAlign: "right", flex: 1, paddingRight: 10 }}>Price:</span>
                    <span style={{ flex: 1 }}>{tour.price}</span>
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
