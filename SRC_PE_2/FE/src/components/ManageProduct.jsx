import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
// TODO [EXAM] BƯỚC 1: Cập nhật đường dẫn import ở đây nếu đi thi bạn tạo file API tên khác
import ProductAPI from "../api/productApi";
import ProductCategoryAPI from "../api/productCategoryApi";
// TODO [EXAM] BƯỚC 2: Sửa tên Component (VD: ManageLaptop, ManageDevice)
export default function ManageProduct() {
    const navigate = useNavigate();

    const [products, setproducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalElements, setTotalElements] = useState(0);

    // TODO [EXAM] BƯỚC 3: Thay đổi các trường Input tìm kiếm gõ trên ô Search (Sửa state tương đương Đề bài cho)
    const [nameInput, setNameInput] = useState("");
    const [categoryInput, setCategoryInput] = useState("");

    const [nameKeyword, setNameKeyword] = useState("");
    const [categoryKeyword, setCategoryKeyword] = useState("");

    const [deletingId, setDeletingId] = useState(null);
    const [reloadKey, setResetReloadKeyloadKey] = useState(0);

    const [itemToDelete, setItemToDelete] = useState(null);

    const toAddPage = () => {
        navigate("/add-product");
    };

    const handleFilter = () => {
        setNameKeyword(nameInput.trim());
        setCategoryKeyword(categoryInput.trim());
        setCurrentPage(1);
        setReloadKey((k) => k + 1);
    };

    const categoryOptions = useMemo(() => {
        return categories
            .map((category) => ({
                id:
                    category?.categoryId ??
                    category?.id ??
                    category?.categoryName ??
                    category?.name,
                name: category?.categoryName ?? category?.name ?? "",
            }))
            .filter((category) => Boolean(category.name));
    }, [categories]);

    useEffect(() => {
        let cancelled = false;

        async function fetchCategories() {
            try {
                const response = await ProductCategoryAPI.getAll();
                // Nếu Backend bọc trong content thì lấy ra, còn lấy mảng gốc (Hoặc mảng rỗng nếu lỗi)
                const data = response?.content || (Array.isArray(response) ? response : []);

                if (!cancelled) {
                    setCategories(data);
                }
            } catch {
                if (!cancelled) {
                    setCategories([]);
                }
            }
        }

        fetchCategories();

        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        let cancelled = false;

        async function fetchproducts() {
            try {
                setLoading(true);
                setError(null);

                const params = {
                    page: Math.max(0, currentPage - 1),
                    size: pageSize,
                };

                // TODO [EXAM] BƯỚC 4: Viết lại các Params gửi lên cho BE lúc bấm Search. (Hỏi BE: params cho tên là `name`, gửi Category là `category` hay gì khác?)
                if (nameKeyword) {
                    params.name = nameKeyword;
                }

                if (categoryKeyword) {
                    params.category = categoryKeyword;
                }

                const response = await ProductAPI.search(params);

                // Nếu Backend bọc trong content thì lấy ra, còn lấy mảng gốc (Hoặc mảng rỗng nếu lỗi)
                const pageContent = response?.content || (Array.isArray(response) ? response : []);

                const serverTotalPages = Number.isFinite(response?.totalPages)
                    ? response.totalPages
                    : 1;

                const serverTotalElements = Number.isFinite(response?.totalElements)
                    ? response.totalElements
                    : pageContent.length;


                if (!cancelled) {
                    const normalizedTotalPages = Math.max(1, serverTotalPages);
                    setproducts(pageContent);
                    setTotalPages(normalizedTotalPages);
                    setTotalElements(Math.max(0, serverTotalElements));

                    if (currentPage > normalizedTotalPages) {
                        setCurrentPage(normalizedTotalPages);
                    }
                }
            } catch (e) {
                if (!cancelled) {
                    setError(e?.response?.data?.message || e?.message || "Fetch failed");
                    setproducts([]);
                    setTotalPages(1);
                    setTotalElements(0);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        fetchproducts();

        return () => {
            cancelled = true;
        };
    }, [currentPage, pageSize, nameKeyword, categoryKeyword, reloadKey]);

    const getproductId = (item) => item?.productId ?? item?.productId;

    // biến này đề hiện modal confirm
    const requestDelete = (item) => {
        const id = getproductId(item);
        setItemToDelete({ id, name: item.productsName });
    };

    const confirmDelete = async () => {
        if (!itemToDelete) return;

        try {
            setDeletingId(itemToDelete.id);
            await ProductAPI.remove(itemToDelete.id);

            if (products.length === 1 && currentPage > 1) {
                setCurrentPage((p) => p - 1);
            } else {
                setResetReloadKeyloadKey((k) => k + 1);
            }
        } catch (e) {
            console.error(e?.response?.data?.message || e?.message || "Xóa thất bại");
        } finally {
            setDeletingId(null);
            setItemToDelete(null);
        }
    };

    const cancelDelete = () => {
        setItemToDelete(null);
    };

    const displayStart = products.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;

    return (
        <div className="home-contentBox">
            <h3 style={{ padding: 16 }}>products list</h3>

            <div style={{ padding: "0 16px 16px" }}>
                <div style={{ marginBottom: 16 }}>
                    <div style={{ marginBottom: 8, display: "flex", alignItems: "center" }}>
                        <span style={{ width: 110 }}>Category:</span>
                        <select
                            style={{ width: 230, height: 32, boxSizing: "border-box" }}
                            value={categoryInput}
                            onChange={(e) => setCategoryInput(e.target.value)}
                        >
                            <option value="">All</option>
                            {categoryOptions.map((category) => (
                                <option key={category.id} value={category.name}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <span style={{ width: 110 }}>products Name:</span>
                        <input
                            style={{ width: 500, height: 32, padding: "0 8px", boxSizing: "border-box" }}
                            value={nameInput}
                            onChange={(e) => setNameInput(e.target.value)}
                        />
                        &nbsp;&nbsp;&nbsp;
                        <button onClick={handleFilter} style={{ padding: "0 24px", height: 32 }}>
                            Filter
                        </button>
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
                                    {/* TODO [EXAM] BƯỚC 5: ĐÂY LÀ HÀNG TIÊU ĐỀ CỦA TABLE. HÃY THÊM SỬA XÓA CÁC CỘT THEO YÊU CẦU ĐỀ BÀI */}
                                    <th>#</th>
                                    <th>Products Name</th>
                                    <th>Category</th>
                                    <th>Quantity</th>
                                    <th>Production Date</th>
                                    <th>Manufacturer</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map((item, index) => {
                                    const productId = getproductId(item);
                                    return (
                                        <tr key={productId ?? `${item.productsName}-${index}`}>
                                            <td>{displayStart + index}</td>
                                            {/* TODO [EXAM] BƯỚC 6: BINDING (ĐỔ DỮ LIỆU JSON) lọt vào TỪNG CỘT CỦA TABLE VỪA TẠO. Số lượng <td> bắt buộc phải bằng với số lượng <th> ở bước 5 */}
                                            <td>
                                                {/* Cột Tên thường bấm để Link sang trang View Detail */}
                                                <Link to={`/products/${productId}`}>{item.productName}</Link>
                                            </td>
                                            <td>{item.categoryName || item.category?.categoryName || ""}</td>
                                            <td>{item.quantity}</td>
                                            <td>{item.productionDate}</td>
                                            <td>{item.manufacturer}</td>
                                            <td>
                                                <span
                                                    onClick={() => navigate(`/update-product/${productId}`)}
                                                    style={{ cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }}
                                                >
                                                    Update
                                                </span>
                                                {" | "}
                                                <span
                                                    onClick={() => !deletingId && requestDelete(item)}
                                                    style={{
                                                        cursor: deletingId === productId ? "not-allowed" : "pointer",
                                                        fontWeight: "bold",
                                                        textDecoration: "underline",
                                                        color: deletingId === productId ? "#999" : "#000"
                                                    }}
                                                >
                                                    {deletingId === productId ? "Deleting..." : "Delete"}
                                                </span>
                                                {" | "}
                                                <span
                                                    onClick={() => navigate(`/product/${productId}`)}
                                                    style={{ cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }}
                                                >
                                                    View
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}

                                {products.length === 0 && (
                                    <tr>
                                        <td colSpan={6} style={{ textAlign: "center" }}>
                                            No records found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: 24,
                                paddingBottom: 20
                            }}
                        >
                            <div>
                                Showing {displayStart} of {totalElements}
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                <span
                                    onClick={() => currentPage > 1 && setCurrentPage(1)}
                                    style={{
                                        cursor: currentPage > 1 ? "pointer" : "not-allowed",
                                        color: currentPage > 1 ? "#000" : "#999"
                                    }}
                                >
                                    Prev
                                </span>

                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                                    <span
                                        key={pageNum}
                                        onClick={() => setCurrentPage(pageNum)}
                                        style={{
                                            padding: "0 4px",
                                            fontWeight: currentPage === pageNum ? "bold" : "normal",
                                            cursor: "pointer"
                                        }}
                                    >
                                        {pageNum}
                                    </span>
                                ))}

                                <span style={{ margin: "0 4px" }}>....</span>

                                <span
                                    onClick={() => currentPage < totalPages && setCurrentPage(totalPages)}
                                    style={{
                                        cursor: currentPage < totalPages ? "pointer" : "not-allowed",
                                        color: currentPage < totalPages ? "#000" : "#999"
                                    }}
                                >
                                    Next
                                </span>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {itemToDelete && (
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
                        width: 600,
                        padding: 0,
                    }}>
                        <div style={{ textAlign: "center", fontWeight: "bold", padding: "16px", fontSize: "16px" }}>
                            Confirmation
                        </div>
                        <div style={{ padding: "30px", textAlign: "center", fontSize: "18px" }}>
                            Are you sure you want to delete products "{itemToDelete.name}"?
                        </div>
                        <div style={{ display: "flex", justifyContent: "center", gap: 80, padding: "10px 0 40px" }}>
                            <button
                                onClick={confirmDelete}
                                style={{ width: 120, padding: "8px 0", background: "#d9d9d9", border: "none", cursor: "pointer", fontSize: "16px", color: "#000" }}
                            >
                                Yes
                            </button>
                            <button
                                onClick={cancelDelete}
                                style={{ width: 120, padding: "8px 0", background: "#d9d9d9", border: "none", cursor: "pointer", fontSize: "16px", color: "#000" }}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}


