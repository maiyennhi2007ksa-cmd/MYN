if (layPhien() != null) {
    window.location = "../Trang_chu/Trang_chu.html";
}
var bieuMau = document.getElementById("Khung_dang_ky");
var loi = document.createElement("p");
loi.setAttribute("class", "Loi");
bieuMau.insertBefore(loi, document.querySelector(".Nut_bam"));
bieuMau.onsubmit = function() {
    var hoTen = document.getElementById("oNhapHoTen").value.trim();
    var tenDN = document.getElementById("oNhapTenDangNhap").value.trim();
    var mk = document.getElementById("oNhapMatKhau").value;
    if (hoTen == "" || tenDN == "" || mk == "") {
        loi.innerText = "Nhập đủ thông tin!";
        return false;
    }
    if (mk.length < 6) {
        loi.innerText = "Mật khẩu ít nhất 6 ký tự!";
        return false;
    }
    var ds = layNguoiDung();
    for (var i = 0; i < ds.length; i++) {
        if (ds[i].tenDN == tenDN) {
            loi.innerText = "Tên đăng nhập đã tồn tại!";
            return false;
        }
    }
    var nguoi = {
        hoTen: hoTen,
        tenDN: tenDN,
        matKhau: mk,
        vaiTro: "1"
    };
    ds.push(nguoi);
    luuNguoiDung(ds);
    window.location = "../Dang_nhap/Dang_nhap.html";
    return false;
};