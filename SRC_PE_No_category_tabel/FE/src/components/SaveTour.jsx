import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MessageModal from "./MessageModal";
import TourAPI from "../api/tourApi";

const initialForm = {
    tourName: "",
    destination: "",
    price: ""
};

export default function SaveTour() {
    const { id } = useParams();
    const isEditMode = Boolean(id);
    const navigate = useNavigate();

    const [form, setForm] = useState(initialForm);
    const [loadingTour, setLoadingTour] = useState(isEditMode);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [modalConfig, setModalConfig] = useState({ isOpen: false, title: "", message: "", onSuccess: null });

    const closeModal = () => {
        setModalConfig(prev => ({ ...prev, isOpen: false }));
        if (modalConfig.onSuccess) {
            modalConfig.onSuccess();
        }
    };

    useEffect(() => {
        if (!isEditMode) return;
        let cancelled = false;

        async function fetchTourDetails() {
            try {
                setLoadingTour(true);
                const data = await TourAPI.getById(id);
                const tourData = data?.content || data || {};

                if (!cancelled) {
                    setForm({
                        tourName: tourData.tourName || "",
                        destination: tourData.destination || "",
                        price: tourData.price || ""
                    });
                }
            } catch (e) {
                if (!cancelled) {
                    setError(e?.response?.data?.message || e?.message || "Cannot load tour details");
                }
            } finally {
                if (!cancelled) setLoadingTour(false);
            }
        }

        fetchTourDetails();
        return () => cancelled = true;
    }, [id, isEditMode]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        if (!form.tourName.trim()) return "Tour name is required";
        if (form.tourName.trim().length > 100) return "Tour name length up to 100";
        if (!form.destination.trim()) return "Destination is required";
        if (form.destination.trim().length > 100) return "Destination length up to 100";
        if (!form.price || Number(form.price) <= 0) return "Price must be greater than 0";
        return "";
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationError = validate();
        if (validationError) {
            setModalConfig({ isOpen: true, title: "Validation Error", message: validationError, onSuccess: null });
            return;
        }

        if (!isEditMode) {
            try {
                const checkData = await TourAPI.getAll();
                const allTours = Array.isArray(checkData) ? checkData : (checkData?.content || []);
                const isDuplicate = allTours.some(t => t.tourName.toLowerCase() === form.tourName.trim().toLowerCase());
                if (isDuplicate) {
                    setModalConfig({ isOpen: true, title: "Error", message: "Tour name already exists (No duplicate allowed).", onSuccess: null });
                    setSaving(false);
                    return;
                }
            } catch (e) {
                console.error("Duplicate check failed", e);
            }
        }

        const payload = {
            tourName: form.tourName.trim(),
            destination: form.destination.trim(),
            price: Number(form.price)
        };

        try {
            setSaving(true);
            if (isEditMode) {
                await TourAPI.update(id, payload);
                setModalConfig({ isOpen: true, title: "Success", message: "Updated tour successfully", onSuccess: () => navigate("/") });
            } else {
                await TourAPI.create(payload);
                setModalConfig({ isOpen: true, title: "Success", message: "Created new tour successfully", onSuccess: () => navigate("/") });
            }
        } catch (e) {
            const action = isEditMode ? "Update" : "Create";
            setModalConfig({ isOpen: true, title: "Error", message: e?.response?.data?.message || e?.message || `${action} failed`, onSuccess: null });
        } finally {
            setSaving(false);
        }
    };

    if (loadingTour) return <div style={{ padding: 12 }}>Loading tour details...</div>;

    return (
        <div style={{ padding: 12 }}>
            <h2 style={{ margin: 0, padding: "8px 20px", fontSize: 30, fontWeight: 700 }}>{isEditMode ? "Update Tour" : "Add New Tour"}</h2>
            <div style={{ minHeight: 420, maxWidth: 800, margin: "0 auto" }}>
                {error && <p style={{ padding: "0 20px", color: "red" }}>{error}</p>}
                <form onSubmit={handleSubmit} style={{ padding: "30px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
                        <label style={{ width: 260, textAlign: "right", marginRight: 16 }}>Tour name:</label>
                        <input name="tourName" value={form.tourName} onChange={handleChange} maxLength={100} style={{ width: 480, height: 34 }} disabled={isEditMode} />
                    </div>
                    <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
                        <label style={{ width: 260, textAlign: "right", marginRight: 16 }}>Destination:</label>
                        <input name="destination" value={form.destination} onChange={handleChange} maxLength={100} style={{ width: 480, height: 34 }} />
                    </div>
                    <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
                        <label style={{ width: 260, textAlign: "right", marginRight: 16 }}>Price:</label>
                        <input type="number" min="0" step="0.01" name="price" value={form.price} onChange={handleChange} style={{ width: 120, height: 34 }} disabled={saving} />
                    </div>
                    <div style={{ marginLeft: 276, display: "flex", gap: 20 }}>
                        <button type="submit" disabled={saving} style={{ minWidth: 110, height: 42, fontWeight: 700, borderRadius: 0, border: "1px solid #4e748f", background: "#d8e4ef", color: "#1a1a1a" }}>
                            {saving ? (isEditMode ? "Updating..." : "Saving...") : (isEditMode ? "Update" : "Save")}
                        </button>
                        <button type="button" onClick={() => navigate("/")} disabled={saving} style={{ minWidth: 110, height: 42, borderRadius: 0, border: "1px solid #3d6d99", background: "#b7cde1", color: "#1a1a1a" }}>
                            Back
                        </button>
                    </div>
                </form>
            </div>
            <MessageModal isOpen={modalConfig.isOpen} title={modalConfig.title} message={modalConfig.message} onClose={closeModal} />
        </div>
    );
}
