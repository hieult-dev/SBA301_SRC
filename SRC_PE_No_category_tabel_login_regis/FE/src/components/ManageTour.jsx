import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import TourAPI from "../api/tourApi";

export default function ManageTour() {
    const navigate = useNavigate();

    const [tours, setTours] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalElements, setTotalElements] = useState(0);

    const [nameInput, setNameInput] = useState("");
    const [destinationInput, setDestinationInput] = useState("");

    const [nameKeyword, setNameKeyword] = useState("");
    const [destinationKeyword, setDestinationKeyword] = useState("");

    const [deletingId, setDeletingId] = useState(null);
    const [reloadKey, setReloadKey] = useState(0);

    const [itemToDelete, setItemToDelete] = useState(null);

    const toAddPage = () => navigate("/add-tour");

    const handleFilter = () => {
        setNameKeyword(nameInput.trim());
        setDestinationKeyword(destinationInput.trim());
        setCurrentPage(1);
        setReloadKey((k) => k + 1);
    };

    useEffect(() => {
        let cancelled = false;

        async function fetchTours() {
            try {
                setLoading(true);
                setError(null);

                const params = {
                    page: Math.max(0, currentPage - 1),
                    size: pageSize,
                };

                if (nameKeyword) params.name = nameKeyword;
                if (destinationKeyword) params.destination = destinationKeyword;

                const response = await TourAPI.search(params);
                const pageContent = response?.content || (Array.isArray(response) ? response : []);
                const serverTotalPages = Number.isFinite(response?.totalPages) ? response.totalPages : 1;
                const serverTotalElements = Number.isFinite(response?.totalElements) ? response.totalElements : pageContent.length;

                if (!cancelled) {
                    const normalizedTotalPages = Math.max(1, serverTotalPages);
                    setTours(pageContent);
                    setTotalPages(normalizedTotalPages);
                    setTotalElements(Math.max(0, serverTotalElements));

                    if (currentPage > normalizedTotalPages) {
                        setCurrentPage(normalizedTotalPages);
                    }
                }
            } catch (e) {
                if (!cancelled) {
                    setError(e?.response?.data?.message || e?.message || "Fetch failed");
                    setTours([]);
                    setTotalPages(1);
                    setTotalElements(0);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        fetchTours();
        return () => cancelled = true;
    }, [currentPage, pageSize, nameKeyword, destinationKeyword, reloadKey]);

    const getTourId = (item) => item?.tourId;

    const requestDelete = (item) => {
        const id = getTourId(item);
        setItemToDelete({ id, name: item.tourName });
    };

    const confirmDelete = async () => {
        if (!itemToDelete) return;

        try {
            setDeletingId(itemToDelete.id);
            await TourAPI.remove(itemToDelete.id);

            if (tours.length === 1 && currentPage > 1) {
                setCurrentPage((p) => p - 1);
            } else {
                setReloadKey((k) => k + 1);
            }
        } catch (e) {
            console.error(e?.response?.data?.message || e?.message || "Delete failed");
        } finally {
            setDeletingId(null);
            setItemToDelete(null);
        }
    };

    const cancelDelete = () => setItemToDelete(null);

    const displayStart = tours.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;

    return (
        <div className="home-contentBox">
            <h3 style={{ padding: 16 }}>Tour List</h3>
            <div style={{ padding: "0 16px 16px" }}>
                <div style={{ marginBottom: 16 }}>
                    <div style={{ marginBottom: 8, display: "flex", alignItems: "center" }}>
                        <span style={{ width: 110 }}>Tour Name:</span>
                        <input style={{ width: 500, height: 32, padding: "0 8px", boxSizing: "border-box" }} value={nameInput} onChange={(e) => setNameInput(e.target.value)} />
                    </div>
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <span style={{ width: 110 }}>Destination:</span>
                        <input style={{ width: 500, height: 32, padding: "0 8px", boxSizing: "border-box" }} value={destinationInput} onChange={(e) => setDestinationInput(e.target.value)} />
                        &nbsp;&nbsp;&nbsp;
                        <button onClick={handleFilter} style={{ padding: "0 24px", height: 32 }}>Filter</button>
                        &nbsp;
                        <button onClick={toAddPage} style={{ padding: "0 24px", height: 32 }}>Add New</button>
                    </div>
                </div>

                {loading && <p style={{ padding: "8px 0" }}>Loading...</p>}
                {error && <p style={{ padding: "8px 0", color: "red" }}>{error}</p>}

                {!loading && !error && (
                    <>
                        <table border="1" width="100%" cellPadding="6">
                            <thead>
                                <tr style={{ background: "#8faadc" }}>
                                    <th>#</th>
                                    <th>Tour Name</th>
                                    <th>Destination</th>
                                    <th>Price(đ)</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tours.map((item, index) => {
                                    const tourId = getTourId(item);
                                    return (
                                        <tr key={tourId || `${item.tourName}-${index}`}>
                                            <td>{displayStart + index}</td>
                                            <td><Link to={`/tour/${tourId}`}>{item.tourName}</Link></td>
                                            <td>{item.destination}</td>
                                            <td>{item.price}</td>
                                            <td>
                                                <span onClick={() => navigate(`/update-tour/${tourId}`)} style={{ cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }}>Update</span>
                                                {" | "}
                                                <span onClick={() => !deletingId && requestDelete(item)} style={{ cursor: deletingId === tourId ? "not-allowed" : "pointer", fontWeight: "bold", textDecoration: "underline", color: deletingId === tourId ? "#999" : "#000" }}>
                                                    {deletingId === tourId ? "Deleting..." : "Delete"}
                                                </span>
                                                {" | "}
                                                <span onClick={() => navigate(`/tour/${tourId}`)} style={{ cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }}>View</span>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {tours.length === 0 && (
                                    <tr><td colSpan={5} style={{ textAlign: "center" }}>No records found</td></tr>
                                )}
                            </tbody>
                        </table>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, paddingBottom: 20 }}>
                            <div>Showing {displayStart} of {totalElements}</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                <span onClick={() => currentPage > 1 && setCurrentPage(1)} style={{ cursor: currentPage > 1 ? "pointer" : "not-allowed", color: currentPage > 1 ? "#000" : "#999" }}>Prev</span>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                                    <span key={pageNum} onClick={() => setCurrentPage(pageNum)} style={{ padding: "0 4px", fontWeight: currentPage === pageNum ? "bold" : "normal", cursor: "pointer" }}>{pageNum}</span>
                                ))}
                                <span style={{ margin: "0 4px" }}>....</span>
                                <span onClick={() => currentPage < totalPages && setCurrentPage(totalPages)} style={{ cursor: currentPage < totalPages ? "pointer" : "not-allowed", color: currentPage < totalPages ? "#000" : "#999" }}>Next</span>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {itemToDelete && (
                <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999 }}>
                    <div style={{ background: "white", border: "1px solid #000", width: 600, padding: 0 }}>
                        <div style={{ textAlign: "center", fontWeight: "bold", padding: "16px", fontSize: "16px" }}>Confirmation</div>
                        <div style={{ padding: "30px", textAlign: "center", fontSize: "18px" }}>Are you sure you want to delete tour "{itemToDelete.name}"?</div>
                        <div style={{ display: "flex", justifyContent: "center", gap: 80, padding: "10px 0 40px" }}>
                            <button onClick={confirmDelete} style={{ width: 120, padding: "8px 0", background: "#d9d9d9", border: "none", cursor: "pointer", fontSize: "16px", color: "#000" }}>Yes</button>
                            <button onClick={cancelDelete} style={{ width: 120, padding: "8px 0", background: "#d9d9d9", border: "none", cursor: "pointer", fontSize: "16px", color: "#000" }}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
