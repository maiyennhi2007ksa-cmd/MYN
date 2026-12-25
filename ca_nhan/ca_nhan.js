const phien = JSON.parse(localStorage.getItem("PhienDangNhap") || "null");
const nutDangXuat = document.getElementById("nutDangXuat");
function yeuCauDangNhapCaNhan() {
    alert("Vui lòng đăng nhập để sử dụng chức năng cá nhân!");
    window.location.href = "../Dang_nhap/Dang_nhap.html";
}
if (nutDangXuat) {
    nutDangXuat.querySelector("span").textContent = phien ? "Đăng xuất" : "Đăng nhập";
    nutDangXuat.addEventListener("click", function(e) {
        e.preventDefault();
        if (phien) {
            localStorage.removeItem("PhienDangNhap");
            window.location.href = "../Dang_nhap/Dang_nhap.html";
        }
        else yeuCauDangNhapCaNhan();
    });
}

const nutChinhSua = document.getElementById("nut-chinh-sua");
const khungChinhSua = document.getElementById("khung-chinh-sua");
const formHoSo = document.getElementById("form-ho-so");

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

    document.getElementById("ten-hien-thi").innerHTML = `${hoTen} <span class="nhan-hoc-sinh">Học sinh</span>`;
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
    document.getElementById("ten-hien-thi").innerHTML = `${hoSoDaLuu.hoTen} <span class="nhan-hoc-sinh">Học sinh</span>`;
    document.getElementById("mo-ta-hien-thi").textContent = hoSoDaLuu.gioiThieu;
    document.getElementById("email-hien-thi").textContent = hoSoDaLuu.email;
    document.getElementById("truong-hien-thi").textContent = hoSoDaLuu.truong;
}

// Số liệu minh họa cho giao diện cá nhân.
document.getElementById("so-tai-lieu").textContent = 8;
document.getElementById("so-noi-dung-luu").textContent = 5;
