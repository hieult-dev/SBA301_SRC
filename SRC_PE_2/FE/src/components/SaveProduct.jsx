import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// TODO [EXAM] BƯỚC 1: Đổi tên import API cho trùng với entity của đề (VD: import LaptopAPI)
import ProductAPI from "../api/productApi";
import ProductCategoryAPI from "../api/productCategoryApi";
import MessageModal from "./MessageModal";

// Bản mẫu form rỗng - dùng khi mở trang Add mới, form sẽ trắng tinh như template này.
// Khi mở trang Update, dữ liệu cũ từ API sẽ được bơm vào thay thế các giá trị "" này.
// TODO [EXAM] BƯỚC 2: Sửa initialForm dưới đây cho đúng với cấu trúc bảng (Table/JSON) của bài thi hôm nay
const initialForm = {
    productName: "",
    price: "",
    manufacturer: "",
    productionDate: "",
    importDate: "",
    categoryId: "",
};

// TODO [EXAM] BƯỚC 3: Đổi tên Component (SaveShoes -> SaveLaptop, v.v...) (Bạn có thể dùng Ctrl+F rồi Replace toàn bộ 'Shoes' bằng tên Mới cho lẹ)
export default function SaveShoes() {
    // Lấy số `id` từ URL. VD: URL là /update-shoes/5 thì id = "5". Nếu URL là /add-shoes thì id = undefined.
    const { id } = useParams();

    // Biến cờ quan trọng nhất: quyết định Component đang chạy theo luồng Add hay Update.
    // Boolean(undefined) = false (Add), Boolean("5") = true (Update)
    const isEditMode = Boolean(id);

    const navigate = useNavigate();

    // Lưu trữ toàn bộ dữ liệu đang nhập trên form (được cập nhật liên tục mỗi khi gõ phím)
    const [form, setForm] = useState(initialForm);

    // Lưu danh sách Category lấy về từ API để đổ vào thẻ <select>
    const [categories, setCategories] = useState([]);

    // true = đang chờ API trả Category về, false = xong. Dùng để disable <select> khi chưa có dữ liệu
    const [loadingCategories, setLoadingCategories] = useState(true);

    // true = đang chờ API trả dữ liệu giày cũ về (chỉ xảy ra khi Update). Dùng để hiện màn hình "Loading..."
    const [loadingProduct, setloadingProduct] = useState(isEditMode);

    // true = đang gọi API lưu/cập nhật. Dùng để disable nút Save, tránh người dùng bấm 2 lần
    const [saving, setSaving] = useState(false);

    // Lưu thông báo lỗi hệ thống (lỗi mạng, lỗi server) để hiện lên màn hình
    const [error, setError] = useState("");

    // Lưu tạm tên Category từ dữ liệu giày cũ (VD: "Sneaker").
    // Cần thiết vì API trả tên Category nhưng <select> cần ID.
    // Phải đợi danh sách Category load xong mới tìm được ID tương ứng.
    const [initialCategoryName, setInitialCategoryName] = useState("");

    // Cấu hình cho Popup thông báo (Validation Error / Success / Error).
    // isOpen: có hiện popup không, title: tiêu đề, message: nội dung, onSuccess: hàm chạy sau khi bấm OK
    const [modalConfig, setModalConfig] = useState({ isOpen: false, title: "", message: "", onSuccess: null });

    // Hàm đóng Popup. Nếu có hàm onSuccess (VD chuyển trang) thì gọi luôn sau khi đóng.
    const closeModal = () => {
        setModalConfig(prev => ({ ...prev, isOpen: false }));
        if (modalConfig.onSuccess) {
            modalConfig.onSuccess();
        }
    };

    // Xào nấu lại mảng `categories` thô từ API thành danh sách { id, name } đồng nhất.
    // Mục đích: phòng ngừa BE trả tên trường khác nhau (categoryId vs id, categoryName vs name).
    // useMemo: chỉ tính toán lại khi `categories` thay đổi, không tính lại vô lý mỗi lần render.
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
            .filter((category) => category.id !== undefined && category.id !== null && Boolean(category.name));
    }, [categories]);

    // ===== useEffect 1: Kéo danh sách Category =====
    // Chạy 1 lần duy nhất khi trang vừa mở ([] rỗng = không phụ thuộc vào biến nào).
    // Cả trang Add lẫn Update đều cần chạy để đổ vào <select> Category.
    useEffect(() => {
        let cancelled = false;

        async function fetchCategories() {
            try {
                setLoadingCategories(true);
                const response = await ProductCategoryAPI.getAll();
                // BE có thể bọc mảng trong `content` (phân trang) hoặc trả thẳng mảng → xử lý cả hai
                const data = response?.content || (Array.isArray(response) ? response : []);

                // Chỉ cập nhật state nếu component chưa bị huỷ (người dùng chưa chuyển trang)
                if (!cancelled) {
                    setCategories(data);
                }
            } catch (e) {
                if (!cancelled) {
                    setError(e?.response?.data?.message || e?.message || "Cannot load categories");
                    setCategories([]);
                }
            } finally {
                if (!cancelled) setLoadingCategories(false);
            }
        }

        fetchCategories();

        // Hàm dọn dẹp: khi người dùng chuyển trang trước khi API trả về, đặt cờ cancelled = true
        // để ngăn setCategories() cập nhật lên component đã bị huỷ (tránh lỗi Memory Leak)
        return () => {
            cancelled = true;
        };
    }, []);

    // ===== useEffect 2: Kéo dữ liệu giày cũ (CHỈ CHẠY KHI UPDATE) =====
    // Phụ thuộc vào [id, isEditMode] → chạy lại nếu id trên URL thay đổi.
    useEffect(() => {
        // Nếu đang ở chế độ Add thì thoát ngay, không gọi API
        if (!isEditMode) return;

        let cancelled = false;

        async function fetchShoeDetails() {
            try {
                setloadingProduct(true);
                const data = await ProductAPI.getById(id);
                // BE có thể bọc data trong `content` hoặc trả thẳng object → xử lý cả hai
                const productData = data?.content || data || {};

                // BE trả ngày dạng "2024-03-15T00:00:00" → cắt bỏ phần giờ → "2024-03-15"
                // vì input type="date" chỉ chấp nhận định dạng yyyy-MM-dd
                const formatDate = (dateString) => {
                    if (!dateString) return "";
                    return dateString.split("T")[0];
                };

                if (!cancelled) {
                    // TODO [EXAM] BƯỚC 4: Rất Quan Trọng - Gán dữ liệu cũ đổ từ API ra vào lại các trường Form tương ứng
                    setForm({
                        productName: productData.productName || "",
                        price: productData.price || "",
                        quantity: productData.quantity || "",
                        manufacturer: productData.manufacturer || "",
                        productionDate: formatDate(productData.productionDate),
                        importDate: formatDate(productData.importDate),
                        // Thử lấy categoryId theo nhiều cách khác nhau tùy cách BE trả về
                        categoryId: productData.categoryId || productData.category?.categoryId || productData.category?.id || "",
                    });

                    // Lưu tên Category tạm thời để useEffect 3 dùng tìm ID sau khi Categories đã load xong
                    if (productData.categoryName) {
                        setInitialCategoryName(productData.categoryName);
                    }
                }
            } catch (e) {
                if (!cancelled) {
                    setError(e?.response?.data?.message || e?.message || "Cannot load shoe details");
                }
            } finally {
                if (!cancelled) setloadingProduct(false);
            }
        }

        fetchShoeDetails();

        return () => {
            cancelled = true;
        };
    }, [id, isEditMode]);

    // ===== useEffect 3: "Trọng tài chờ đợi" - Ghép tên Category với ID =====
    // Vấn đề: useEffect 1 và 2 gọi API song song, không biết cái nào về trước.
    // Nếu dữ liệu Giày về trước: biết tên "Sneaker" nhưng Categories chưa có → chưa tìm được ID
    // Nếu Categories về trước: có danh sách nhưng chưa biết cần tìm tên gì → bỏ qua
    // → useEffect này ngồi canh CẢ HAI, hễ một trong hai thay đổi là bật dậy kiểm tra.
    // Khi cả hai đều sẵn sàng → tìm ID của "Sneaker" → điền vào form.categoryId → <select> tô sáng đúng ô
    useEffect(() => {
        if (
            isEditMode &&           // Chỉ cần xử lý khi đang Update
            categories.length > 0 && // Categories đã load xong chưa?
            initialCategoryName &&   // Đã biết tên Category của giày chưa?
            !form.categoryId         // Chưa có ID → cần tìm. Có rồi → bỏ qua để tránh gán lại vô hạn
        ) {
            // Tìm trong danh sách categoryOptions xem tên nào khớp với initialCategoryName
            const matched = categoryOptions.find(c => c.name === initialCategoryName);
            if (matched) {
                // Chỉ cập nhật mỗi mình categoryId, giữ nguyên các trường khác bằng spread ...prev
                setForm(prev => ({ ...prev, categoryId: matched.id }));
            }
        }
    }, [categories, initialCategoryName, categoryOptions, form.categoryId, isEditMode]);

    // Hàm xử lý thay đổi của TẤT CẢ các ô input, select, date trong form.
    // Bí quyết: prop `name="productName"` trên thẻ <input> phải viết y chang key trong initialForm.
    // Khi gõ vào ô nào, hàm đọc name của ô đó và tự cập nhật đúng trường tương ứng trong state `form`.
    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    // Kiểm tra dữ liệu trước khi cho phép gửi lên server.
    // Trả về chuỗi thông báo lỗi nếu sai, trả về "" (rỗng) nếu hợp lệ.
    // Kiểm tra lần lượt từng điều kiện, gặp cái nào sai thì return ngay, không kiểm tra tiếp.
    // TODO [EXAM] BƯỚC 5: Viết lại các luật Validation (check rỗng, check âm/dương, check kí tự) theo đoạn miêu tả yêu cầu của đề bài thi. Trả về String rỗng "" nếu Hợp lệ.
    const validate = () => {
        if (!form.productName.trim()) return "Shoes name is required";
        if (form.productName.trim().length > 100) return "Shoes name length up to 100";
        if (!form.price || Number(form.price) <= 0 || Number(form.price) >= 10000) return "Price must be greater than 0 and less than 10000";
        if (form.price.toString().length > 5) return "Price length up to 5";
        if (!form.manufacturer.trim()) return "Manufacturer is required";
        if (form.manufacturer.trim().length > 100) return "Manufacturer length up to 100";
        if (!form.productionDate) return "Production date is required";
        if (!form.importDate) return "Import date is required";
        // So sánh chuỗi "yyyy-MM-dd" được vì định dạng này so sánh đúng thứ tự thời gian theo alphabet
        if (form.importDate < form.productionDate) return "Import date must be after or equal production date";
        if (!form.categoryId) return "Category is required";
        return ""; // Không có lỗi gì → cho phép gửi lên server
    };

    // Hàm chạy khi bấm nút Save/Update (được gắn vào sự kiện onSubmit của <form>)
    const handleSubmit = async (event) => {
        // Chặn hành vi mặc định của HTML form (reload lại trang)
        event.preventDefault();

        // Bước 1: Chạy validate trước. Nếu có lỗi → hiện popup thông báo và dừng lại
        const validationError = validate();
        if (validationError) {
            setModalConfig({ isOpen: true, title: "Validation Error", message: validationError, onSuccess: null });
            return;
        }

        // Bước 2 (Chỉ khi Add): Kiểm tra trùng tên với dữ liệu đã có trên server
        if (!isEditMode) {
            try {
                const checkData = await ProductAPI.getAll();
                const allShoes = Array.isArray(checkData) ? checkData : (checkData?.content || []);
                // So sánh tên không phân biệt hoa thường (toLowerCase)
                const isDuplicate = allShoes.some(s => s.productName.toLowerCase() === form.productName.trim().toLowerCase());
                if (isDuplicate) {
                    setModalConfig({ isOpen: true, title: "Error", message: "Shoes name already exists (No duplicate allowed).", onSuccess: null });
                    setSaving(false);
                    return;
                }
            } catch (e) {
                console.error("Duplicate check failed", e);
            }
        }

        // Bước 3: Đóng gói dữ liệu thành Payload để gửi lên API
        // Number() ép kiểu về số cho các trường cần là number (price, categoryId)
        const categoryIdNumber = Number(form.categoryId);
        // TODO [EXAM] BƯỚC 6: Tạo gói Payload (Body) truyền lên API. Dữ liệu đẩy lên phải map đúng key mà Backend nó cho.
        const payload = {
            productName: form.productName.trim(),
            price: Number(form.price),
            quantity: Number(form.quantity),
            manufacturer: form.manufacturer.trim(),
            productionDate: form.productionDate,
            importDate: form.importDate,
            // Nếu categoryId ép thành số bị NaN (không phải số) thì giữ nguyên dạng string
            categoryId: Number.isNaN(categoryIdNumber) ? form.categoryId : categoryIdNumber,
        };

        // Bước 4: Gọi đúng API tùy chế độ Add/Update
        try {
            setSaving(true); // Bật cờ "đang lưu" → disable nút Save, tránh bấm 2 lần
            if (isEditMode) {
                // Update → PUT /shoes/{id}
                await ProductAPI.update(id, payload);
                // onSuccess: sau khi bấm OK trên popup → tự động chuyển về trang danh sách
                setModalConfig({ isOpen: true, title: "Success", message: "Updated shoes successfully", onSuccess: () => navigate("/") });
            } else {
                // Add → POST /shoes
                await ProductAPI.create(payload);
                setModalConfig({ isOpen: true, title: "Success", message: "Created new shoes successfully", onSuccess: () => navigate("/") });
            }
        } catch (e) {
            // Ưu tiên lấy message lỗi từ BE trả về, nếu không có thì dùng message mặc định
            const action = isEditMode ? "Update" : "Create";
            setModalConfig({ isOpen: true, title: "Error", message: e?.response?.data?.message || e?.message || `${action} failed`, onSuccess: null });
        } finally {
            setSaving(false); // Dù thành công hay thất bại đều tắt cờ "đang lưu"
        }
    };

    // Hiện màn hình loading trong khi đang kéo dữ liệu giày cũ về (chỉ xảy ra khi Update)
    if (loadingProduct) return <div style={{ padding: 12 }}>Loading shoe details...</div>;

    return (
        <div style={{ padding: 12 }}>
            {/* TODO [EXAM] BƯỚC 7: Đổi tất cả chữ Label cứng thành tiêu đề của Entity. VD "Update Laptop" thay vì "Update Shoes" */}
            {/* isEditMode quyết định tiêu đề h2 hiện "Update Shoes" hay "Add New Shoes" */}
            <h2 style={{ margin: 0, padding: "8px 20px", fontSize: 30, fontWeight: 700 }}>{isEditMode ? "Update Shoes" : "Add New Shoes"}</h2>
            <div
                style={{
                    minHeight: 420,
                    maxWidth: 800,
                    margin: "0 auto"
                }}
            >
                {/* Hiện lỗi hệ thống (lỗi mạng) nếu có */}
                {error && <p style={{ padding: "0 20px", color: "red" }}>{error}</p>}

                {/* onSubmit gắn với handleSubmit → bấm nút Save sẽ kích hoạt hàm đó */}
                <form onSubmit={handleSubmit} style={{ padding: "30px 20px" }}>
                    {/* TODO [EXAM] BƯỚC 8: Thay đổi số lượng Khối (Div) nhập input. Prop `name="..."` PHẢI giống hệt với key của mục initialForm ở trên */}

                    {/* Mỗi khối div là một hàng: label bên trái + input bên phải */}
                    {/* disabled={isEditMode}: ô tên không cho sửa khi Update (theo yêu cầu nghiệp vụ) */}
                    <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
                        <label style={{ width: 260, textAlign: "right", marginRight: 16 }}>Product name:</label>
                        <input
                            name="productName"
                            value={form.productName}
                            onChange={handleChange}
                            maxLength={100}
                            style={{ width: 480, height: 34 }}
                        />
                    </div>

                    <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
                        <label style={{ width: 260, textAlign: "right", marginRight: 16 }}>Price:</label>
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            name="price"
                            maxLength={5}
                            value={form.price}
                            onChange={handleChange}
                            style={{ width: 120, height: 34 }}
                            disabled={saving}
                        />
                    </div>

                    <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
                        <label style={{ width: 260, textAlign: "right", marginRight: 16 }}>Quantity:</label>
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            name="quantity"
                            maxLength={5}
                            value={form.quantity}
                            onChange={handleChange}
                            style={{ width: 120, height: 34 }}
                            disabled={saving}
                        />
                    </div>

                    <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
                        <label style={{ width: 260, textAlign: "right", marginRight: 16 }}>Manufacture:</label>
                        <input
                            name="manufacturer"
                            value={form.manufacturer}
                            onChange={handleChange}
                            maxLength={100}
                            style={{ width: 480, height: 34 }}
                            disabled={saving}
                        />
                    </div>

                    <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
                        <label style={{ width: 260, textAlign: "right", marginRight: 16 }}>Production Date:</label>
                        {/* type="date" hiện lịch chọn ngày, value phải là chuỗi "yyyy-MM-dd" */}
                        <input
                            type="date"
                            name="productionDate"
                            value={form.productionDate}
                            onChange={handleChange}
                            style={{ width: 200, height: 34 }}
                            disabled={saving}
                        />
                    </div>

                    <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
                        <label style={{ width: 260, textAlign: "right", marginRight: 16 }}>Import Date:</label>
                        <input
                            type="date"
                            name="importDate"
                            value={form.importDate}
                            onChange={handleChange}
                            style={{ width: 200, height: 34 }}
                            disabled={saving}
                        />
                    </div>

                    {/* disabled khi đang saving hoặc categories chưa load xong */}
                    <div style={{ display: "flex", alignItems: "center", marginBottom: 26 }}>
                        <label style={{ width: 260, textAlign: "right", marginRight: 16 }}>Category:</label>
                        <select
                            name="categoryId"
                            value={form.categoryId}
                            onChange={handleChange}
                            style={{ width: 180, height: 34 }}
                            disabled={saving || loadingCategories}
                        >
                            <option value="">Select category</option>
                            {/* Đổ danh sách category từ API vào các thẻ <option> */}
                            {categoryOptions.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Căn lề trái cho nút bằng marginLeft = width của label (260) + marginRight (16) = 276 */}
                    <div style={{ marginLeft: 276, display: "flex", gap: 20 }}>
                        {/* type="submit" → bấm nút này sẽ kích hoạt sự kiện onSubmit của <form> */}
                        <button
                            type="submit"
                            disabled={saving}
                            style={{
                                minWidth: 110,
                                height: 42,
                                fontWeight: 700,
                                borderRadius: 0,
                                border: "1px solid #4e748f",
                                background: "#d8e4ef",
                                color: "#1a1a1a",
                            }}
                        >
                            {/* Tự đổi chữ nút theo trạng thái: đang lưu hay không, Add hay Update */}
                            {saving ? (isEditMode ? "Updating..." : "Saving...") : (isEditMode ? "Update" : "Save")}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            disabled={saving}
                            style={{
                                minWidth: 110,
                                height: 42,
                                borderRadius: 0,
                                border: "1px solid #3d6d99",
                                background: "#b7cde1",
                                color: "#1a1a1a",
                            }}
                        >
                            Back
                        </button>
                    </div>
                </form>
            </div>

            {/* Popup thông báo dùng chung cho Validation Error / Success / Error từ API */}
            <MessageModal
                isOpen={modalConfig.isOpen}
                title={modalConfig.title}
                message={modalConfig.message}
                onClose={closeModal}
            />
        </div>
    );
}
