function layDanhSachNguoiDung() {
    return JSON.parse(localStorage.getItem("NguoiDung") || "[]");
}
function daDangNhap() {
    return localStorage.getItem("PhienDangNhap") !== null;
}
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

document.getElementById("formDangNhap").addEventListener("submit", function (e) {
    e.preventDefault();

    const tenDN   = document.getElementById("Ten_dang_nhap");
    const matKhau = document.getElementById("Mat_khau");

    // BƯỚC 1: Kiểm tra đã đăng nhập chưa
    if (daDangNhap()) {
        window.location.href = encodeURI("../Trang chủ/Trang_chu.html");
        return;
    }

    // BƯỚC 2: Kiểm tra rỗng
    let hopLe = true;
    [tenDN, matKhau].forEach(xoaLoi);

    if (tenDN.value.trim() === "") {
        baoLoi(tenDN, "Tên đăng nhập không được bỏ trống");
        hopLe = false;
    }
    if (matKhau.value === "") {
        baoLoi(matKhau, "Mật khẩu không được bỏ trống");
        hopLe = false;
    }
    if (!hopLe) return;

    // BƯỚC 3: Kiểm tra tồn tại & đối chiếu mật khẩu
    const dsNguoiDung = layDanhSachNguoiDung();
    const nguoiDung = dsNguoiDung.find(
        u => u.TenDangNhap.toLowerCase() === tenDN.value.trim().toLowerCase()
    );

    if (!nguoiDung) {
        baoLoi(tenDN, "Tài khoản không tồn tại");
        return;
    }
    if (nguoiDung.MatKhau !== matKhau.value) {
        baoLoi(matKhau, "Mật khẩu không đúng");
        return;
    }

    // BƯỚC 4: Kiểm tra trạng thái & lưu phiên
    if (nguoiDung.TrangThai !== "Hoạt động") {
        alert("Tài khoản của bạn đã bị khóa.");
        return;
    }

    const phien = {
        MaNguoiDung: nguoiDung.MaNguoiDung,
        HoTen: nguoiDung.HoTen,
        TenDangNhap: nguoiDung.TenDangNhap,
        VaiTro: nguoiDung.VaiTro
        // Không lưu MatKhau vào phiên
    };
    localStorage.setItem("PhienDangNhap", JSON.stringify(phien));

    alert("Đăng nhập thành công!");
    window.location.href = encodeURI("../Trang chủ/Trang_chu.html");
});