// ====== GIẢ LẬP DB bằng localStorage ======
function layDanhSachNguoiDung() {
    return JSON.parse(localStorage.getItem("NguoiDung") || "[]");
}
function luuDanhSachNguoiDung(ds) {
    localStorage.setItem("NguoiDung", JSON.stringify(ds));
}
function sinhMaNguoiDung(ds) {
    if (ds.length === 0) return 1;
    return Math.max(...ds.map(u => u.MaNguoiDung)) + 1;
}
function daDangNhap() {
    return localStorage.getItem("PhienDangNhap") !== null;
}

// ====== HIỂN THỊ LỖI ======
function baoLoi(input, thongBao) {
    input.style.borderColor = "red";
    let span = input.parentElement.querySelector(".loi");
    if (!span) {
        span = document.createElement("span");
        span.className = "loi";
        span.style.color = "red";
        span.style.fontSize = "12px";
        input.parentElement.insertBefore(span, input.nextSibling);
    }
    span.textContent = thongBao;
}
function xoaLoi(input) {
    input.style.borderColor = "#b5cbd9";
    const span = input.parentElement.querySelector(".loi");
    if (span) span.remove();
}

// ====== XỬ LÝ ĐĂNG KÝ ======
document.getElementById("formDangKy").addEventListener("submit", function (e) {
    e.preventDefault();

    const hoTen   = document.getElementById("Ho_ten");
    const tenDN   = document.getElementById("Ten_dang_nhap");
    const matKhau = document.getElementById("Mat_khau");

    // BƯỚC 1: Đã đăng nhập thì về trang chủ
    if (daDangNhap()) {
        window.location.href = encodeURI("../Trang chủ/Trang_chu.html");
        return;
    }

    // BƯỚC 2: Kiểm tra hợp lệ
    let hopLe = true;
    [hoTen, tenDN, matKhau].forEach(xoaLoi);

    if (hoTen.value.trim() === "") {
        baoLoi(hoTen, "Họ tên không được bỏ trống");
        hopLe = false;
    }
    if (tenDN.value.trim() === "") {
        baoLoi(tenDN, "Tên đăng nhập không được bỏ trống");
        hopLe = false;
    }
    if (matKhau.value === "") {
        baoLoi(matKhau, "Mật khẩu không được bỏ trống");
        hopLe = false;
    }
    if (tenDN.value.trim() !== "" && !/^[a-zA-Z0-9_]{3,50}$/.test(tenDN.value.trim())) {
        baoLoi(tenDN, "Tên đăng nhập 3–50 ký tự, chỉ chữ, số, gạch dưới");
        hopLe = false;
    }
    if (matKhau.value !== "" && matKhau.value.length < 6) {
        baoLoi(matKhau, "Mật khẩu tối thiểu 6 ký tự");
        hopLe = false;
    }
    if (!hopLe) return;

    // BƯỚC 3: Kiểm tra trùng tên đăng nhập
    const dsNguoiDung = layDanhSachNguoiDung();
    const trung = dsNguoiDung.some(
        u => u.TenDangNhap.toLowerCase() === tenDN.value.trim().toLowerCase()
    );
    if (trung) {
        baoLoi(tenDN, "Tên đăng nhập đã được sử dụng");
        return;
    }

    // BƯỚC 4: Khởi tạo tài khoản
    const nguoiDungMoi = {
        MaNguoiDung: sinhMaNguoiDung(dsNguoiDung),
        HoTen: hoTen.value.trim(),
        TenDangNhap: tenDN.value.trim(),
        MatKhau: matKhau.value,
        VaiTro: 1, // Người đăng bài
        TrangThai: "Hoạt động",
        NgayTao: new Date().toISOString()
    };

    try {
        dsNguoiDung.push(nguoiDungMoi);
        luuDanhSachNguoiDung(dsNguoiDung);
        alert("Đăng ký thành công! Vui lòng đăng nhập.");
        window.location.href = encodeURI("../Đăng nhập/Dang_nhap.html");
    } catch (err) {
        alert("Tạo tài khoản thất bại: " + err.message);
    }
});