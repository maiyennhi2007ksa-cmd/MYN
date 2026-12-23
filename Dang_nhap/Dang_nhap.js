// Nếu đã đăng nhập rồi thì vào thẳng Trang chủ
if (daDangNhap()) {
    window.location.href = "../Trang_chu/Trang_chu.html";
}

document.getElementById("formDangNhap").addEventListener("submit", function (e) {
    e.preventDefault();

    var oTenDN = document.getElementById("Ten_dang_nhap");
    var oMatKhau = document.getElementById("Mat_khau");

    xoaLoi(oTenDN);
    xoaLoi(oMatKhau);

    var hopLe = true;
    if (oTenDN.value.trim() === "") {
        baoLoi(oTenDN, "Tên đăng nhập không được bỏ trống");
        hopLe = false;
    }
    if (oMatKhau.value === "") {
        baoLoi(oMatKhau, "Mật khẩu không được bỏ trống");
        hopLe = false;
    }
    if (!hopLe) return;

    var dsNguoiDung = layDSNguoiDung();
    var nguoiDung = null;
    for (var i = 0; i < dsNguoiDung.length; i++) {
        if (dsNguoiDung[i].TenDangNhap.toLowerCase() ===
            oTenDN.value.trim().toLowerCase()) {
            nguoiDung = dsNguoiDung[i];
            break;
        }
    }

    if (!nguoiDung) {
        baoLoi(oTenDN, "Tài khoản không tồn tại");
        return;
    }
    if (nguoiDung.MatKhau !== oMatKhau.value) {
        baoLoi(oMatKhau, "Mật khẩu không đúng");
        return;
    }
    if (nguoiDung.TrangThai !== "Hoạt động") {
        alert("Tài khoản của bạn đã bị khóa.");
        return;
    }

    var phien = {
        MaNguoiDung: nguoiDung.MaNguoiDung,
        HoTen: nguoiDung.HoTen,
        TenDangNhap: nguoiDung.TenDangNhap,
        VaiTro: nguoiDung.VaiTro
    };
    localStorage.setItem("PhienDangNhap", JSON.stringify(phien));

    alert("Đăng nhập thành công!");
    window.location.href = "../Trang_chu/Trang_chu.html";
});