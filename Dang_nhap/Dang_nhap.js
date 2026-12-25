if (layPhien() != null) {
    window.location = "../Trang_chu/Trang_chu.html";
}
var bieuMau = document.getElementById("Khung_dang_nhap");
var loi = document.createElement("p");
loi.setAttribute("class", "Loi");
bieuMau.insertBefore(loi, document.querySelector(".Nut_bam"));
bieuMau.onsubmit = function() {
    var tenDN = document.getElementById("oNhapTenDangNhap").value.trim();
    var mk = document.getElementById("oNhapMatKhau").value;
    if (tenDN == "" || mk == "") {
        loi.innerText = "Nhập tên đăng nhập và mật khẩu!";
        return false;
    }
    var ds = layNguoiDung();
    for (var i = 0; i < ds.length; i++) {
        if (ds[i].tenDN == tenDN && ds[i].matKhau == mk) {
            luuPhien(ds[i]);

            window.location = "../Trang_chu/Trang_chu.html";

            return false;
        }
    }
    loi.innerText = "Sai tên đăng nhập hoặc mật khẩu!";
    return false;
};
