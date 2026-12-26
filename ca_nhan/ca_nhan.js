ganDangXuat();
const phien = layPhien();
function yeuCauDangNhapCaNhan() {
    alert("Vui lòng đăng nhập để sử dụng chức năng cá nhân!");
    window.location.href = "../Dang_nhap/Dang_nhap.html";
}

const nutChinhSua = document.getElementById("nut-chinh-sua");
const khungChinhSua = document.getElementById("khung-chinh-sua");
const formHoSo = document.getElementById("form-ho-so");
const tenHienThi = document.getElementById("ten-hien-thi");

function capNhatTenHienThi(hoTen) {
    tenHienThi.firstChild.textContent = hoTen + " ";
    document.querySelector(".anh-ho-so").textContent = hoTen.charAt(0).toUpperCase();
}

if (!phien) nutChinhSua.textContent = "🔒 Đăng nhập để chỉnh sửa";
nutChinhSua.addEventListener("click", function() {
    if (!phien) {
        yeuCauDangNhapCaNhan();
        return;
    }
    khungChinhSua.classList.toggle("an");
});

formHoSo.addEventListener("submit", function(suKien) {
    suKien.preventDefault();
    if (!phien) {
        yeuCauDangNhapCaNhan();
        return;
    }

    const hoTen = document.getElementById("nhap-ho-ten").value.trim();
    const gioiThieu = document.getElementById("nhap-gioi-thieu").value.trim();
    const email = document.getElementById("nhap-email").value.trim();
    const truong = document.getElementById("nhap-truong").value.trim();

    if (hoTen === "") {
        alert("Vui lòng nhập họ và tên.");
        return;
    }

    capNhatTenHienThi(hoTen);
    document.getElementById("mo-ta-hien-thi").textContent = gioiThieu;
    document.getElementById("email-hien-thi").textContent = email;
    document.getElementById("truong-hien-thi").textContent = truong;

    localStorage.setItem("hoSoStudyConnect", JSON.stringify({ hoTen, gioiThieu, email, truong }));
    khungChinhSua.classList.add("an");
    alert("Đã cập nhật hồ sơ!");
});

const hoSoDaLuu = JSON.parse(localStorage.getItem("hoSoStudyConnect") || "null");
if (hoSoDaLuu) {
    document.getElementById("nhap-ho-ten").value = hoSoDaLuu.hoTen;
    document.getElementById("nhap-gioi-thieu").value = hoSoDaLuu.gioiThieu;
    document.getElementById("nhap-email").value = hoSoDaLuu.email;
    document.getElementById("nhap-truong").value = hoSoDaLuu.truong;
    capNhatTenHienThi(hoSoDaLuu.hoTen);
    document.getElementById("mo-ta-hien-thi").textContent = hoSoDaLuu.gioiThieu;
    document.getElementById("email-hien-thi").textContent = hoSoDaLuu.email;
    document.getElementById("truong-hien-thi").textContent = hoSoDaLuu.truong;
} else if (phien) {
    document.getElementById("nhap-ho-ten").value = phien.hoTen;
    capNhatTenHienThi(phien.hoTen);
}

function capNhatThongKe() {
    const baiDaDang = phien
        ? layBai().filter(function(bai) { return bai.tenDN === phien.tenDN; }).length
        : 0;
    const taiLieuDaChiaSe = phien
        ? JSON.parse(localStorage.getItem("dsTaiLieuChiaSe") || "[]")
            .filter(function(taiLieu) { return taiLieu.tenDN === phien.tenDN; }).length
        : 0;
    const noiDungDaLuu = phien
        ? JSON.parse(localStorage.getItem("taiLieuDaLuu") || "[]").length
        : 0;

    document.getElementById("so-bai-thao-luan").textContent = baiDaDang;
    document.getElementById("so-tai-lieu").textContent = taiLieuDaChiaSe;
    document.getElementById("so-noi-dung-luu").textContent = noiDungDaLuu;
}

capNhatThongKe();
window.addEventListener("storage", capNhatThongKe);
