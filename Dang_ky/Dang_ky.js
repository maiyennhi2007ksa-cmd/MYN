// Nếu đã đăng nhập rồi thì vào thẳng Trang chủ
if (daDangNhap()) {
    window.location.href = "../Trang_chu/Trang_chu.html";
}

document.getElementById("formDangKy").addEventListener("submit", function (e) {
    e.preventDefault();

    var oHoTen = document.getElementById("Ho_ten");
    var oTenDN = document.getElementById("Ten_dang_nhap");
    var oMatKhau = document.getElementById("Mat_khau");

    xoaLoi(oHoTen);
    xoaLoi(oTenDN);
    xoaLoi(oMatKhau);

    var hopLe = true;

    if (oHoTen.value.trim() === "") {
        baoLoi(oHoTen, "Họ tên không được bỏ trống");
        hopLe = false;
    }
    if (oTenDN.value.trim() === "") {
        baoLoi(oTenDN, "Tên đăng nhập không được bỏ trống");
        hopLe = false;
    }
    if (oTenDN.value.trim() !== "" &&
        !/^[a-zA-Z0-9_]{3,50}$/.test(oTenDN.value.trim())) {
        baoLoi(oTenDN, "Tên đăng nhập 3–50 ký tự, chỉ chữ, số, gạch dưới");
        hopLe = false;
    }
    if (oMatKhau.value === "") {
        baoLoi(oMatKhau, "Mật khẩu không được bỏ trống");
        hopLe = false;
    }
    if (oMatKhau.value !== "" && oMatKhau.value.length < 6) {
        baoLoi(oMatKhau, "Mật khẩu tối thiểu 6 ký tự");
        hopLe = false;
    }
    if (!hopLe) return;

    var dsNguoiDung = layDSNguoiDung();
    for (var i = 0; i < dsNguoiDung.length; i++) {
        if (dsNguoiDung[i].TenDangNhap.toLowerCase() ===
            oTenDN.value.trim().toLowerCase()) {
            baoLoi(oTenDN, "Tên đăng nhập đã được sử dụng");
            return;
        }
    }

    var nguoiDungMoi = {
        MaNguoiDung: sinhMa(dsNguoiDung, "MaNguoiDung"),
        HoTen: oHoTen.value.trim(),
        TenDangNhap: oTenDN.value.trim(),
        MatKhau: oMatKhau.value,
        NgaySinh: "",
        AnhDaiDien: "",
        VaiTro: 1,
        TrangThai: "Hoạt động",
        NgayTao: new Date().toISOString()
    };
    dsNguoiDung.push(nguoiDungMoi);
    luuDSNguoiDung(dsNguoiDung);

    alert("Đăng ký thành công! Vui lòng đăng nhập.");
    window.location.href = "../Dang_nhap/Dang_nhap.html";
});