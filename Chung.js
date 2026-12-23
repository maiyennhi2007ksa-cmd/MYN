// =====================================================
// CHUNG.JS — JS dùng chung cho toàn bộ website
// =====================================================

// ===== TIỆN ÍCH =====

function layDS(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
}
function luuDS(key, ds) {
    localStorage.setItem(key, JSON.stringify(ds));
}
function layPhien() {
    return JSON.parse(localStorage.getItem("PhienDangNhap") || "null");
}
function sinhMa(ds, tenTruong) {
    if (ds.length === 0) return 1;
    var max = 0;
    for (var i = 0; i < ds.length; i++) {
        if (ds[i][tenTruong] > max) max = ds[i][tenTruong];
    }
    return max + 1;
}
function thoiGianHienThi(iso) {
    return new Date(iso).toLocaleString("vi-VN", {
        hour: "2-digit", minute: "2-digit",
        day: "2-digit", month: "2-digit", year: "numeric"
    });
}
function thoiGianTuongDoi(iso) {
    var giay = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
    if (giay < 60) return "Vừa xong";
    if (giay < 3600) return Math.floor(giay / 60) + " phút trước";
    if (giay < 86400) return Math.floor(giay / 3600) + " giờ trước";
    return Math.floor(giay / 86400) + " ngày trước";
}

// ===== NGƯỜI DÙNG =====
function layDSNguoiDung() {
    return JSON.parse(localStorage.getItem("NguoiDung") || "[]");
}
function luuDSNguoiDung(ds) {
    localStorage.setItem("NguoiDung", JSON.stringify(ds));
}
function daDangNhap() {
    return localStorage.getItem("PhienDangNhap") !== null;
}
function dangXuat() {
    localStorage.removeItem("PhienDangNhap");
    window.location.href = "../Dang_nhap/Dang_nhap.html";
}

function baoLoi(oNhap, thongBao) {
    oNhap.style.borderColor = "red";
    var span = oNhap.parentElement.querySelector(".loi");
    if (!span) {
        span = document.createElement("span");
        span.className = "loi";
        oNhap.parentElement.insertBefore(span, oNhap.nextSibling);
    }
    span.textContent = thongBao;
}
function xoaLoi(oNhap) {
    oNhap.style.borderColor = "#b5cbd9";
    var span = oNhap.parentElement.querySelector(".loi");
    if (span) span.remove();
}

// ===== QUAN HỆ BẠN BÈ =====
function laBanBe(maA, maB) {
    var ds = layDS("BanBe");
    for (var i = 0; i < ds.length; i++) {
        var b = ds[i];
        if (b.TrangThai !== "ChapNhan") continue;
        if (b.MaNguoiGui === maA && b.MaNguoiNhan === maB) return true;
        if (b.MaNguoiGui === maB && b.MaNguoiNhan === maA) return true;
    }
    return false;
}

// ===== KIỂM TRA QUYỀN XEM =====
function coTheXemBai(bai, phien) {
    if (!phien) {
        return bai.PhamVi === "Public" && bai.TrangThai === "Công khai";
    }
    if (bai.MaNguoiDung === phien.MaNguoiDung) return true;
    if (phien.VaiTro === 2) return true;
    if (bai.TrangThai !== "Công khai") return false;
    if (bai.PhamVi === "Only Me") return false;
    if (bai.PhamVi === "Friends") {
        return laBanBe(phien.MaNguoiDung, bai.MaNguoiDung);
    }
    return true;
}

function coTheXemTaiLieu(tl, phien) {
    if (!phien) {
        return tl.PhamVi === "Public" && tl.TrangThai === "Công khai";
    }
    if (tl.MaNguoiDung === phien.MaNguoiDung) return true;
    if (phien.VaiTro === 2) return true;
    if (tl.TrangThai !== "Công khai") return false;
    if (tl.PhamVi === "Only Me") return false;
    if (tl.PhamVi === "Friends") {
        return laBanBe(phien.MaNguoiDung, tl.MaNguoiDung);
    }
    return true;
}

// ===== HIỂN THỊ ĐÍNH KÈM =====
function taoKhungDinhKem(url) {
    if (!url) return "";
    var duoi = url.toLowerCase();
    if (duoi.match(/\.(jpg|jpeg|png|gif|webp|bmp|svg)$/)) {
        return '<div class="Dinh_kem"><img src="' + url + '" alt="Đính kèm"></div>';
    }
    if (duoi.match(/\.(mp4|webm|ogg|mov)$/)) {
        return '<div class="Dinh_kem"><video src="' + url + '" controls></video></div>';
    }
    return '<div class="Dinh_kem"><a href="' + url + '" target="_blank">🔗 Liên kết đính kèm</a></div>';
}

// ===== HIỂN THỊ SIDEBAR =====
function hienSidebar(trangDangChon) {
    var oSidebar = document.getElementById("sidebar");
    if (!oSidebar) return;

    var phien = layPhien();

    var menu = [
        { ma: "trang_chu", link: "../Trang_chu/Trang_chu.html", ten: "Trang chủ",
          icon: "https://cdn-icons-png.flaticon.com/128/3917/3917014.png" },
        { ma: "thao_luan", link: "../Thao_luan/Thao_luan.html", ten: "Thảo luận",
          icon: "https://cdn-icons-png.flaticon.com/128/3916/3916603.png" },
        { ma: "tai_lieu", link: "../Tai_lieu/Tai_lieu.html", ten: "Tài liệu",
          icon: "https://cdn-icons-png.flaticon.com/128/3914/3914193.png" },
        { ma: "ban_be", link: "../Ban_be/Ban_be.html", ten: "Bạn bè",
          icon: "https://cdn-icons-png.flaticon.com/128/3914/3914353.png" },
        { ma: "ca_nhan", link: "../Ca_nhan/Ca_nhan.html", ten: "Cá nhân",
          icon: "https://cdn-icons-png.flaticon.com/128/3917/3917559.png" }
    ];

    var html = "";
    html += '<div class="Logo_brand">';
    html += '<span class="Icon_brand">🎓</span>';
    html += '<span class="Ten_brand">StudyConnect</span>';
    html += '</div>';
    html += '<nav><ul>';

    for (var i = 0; i < menu.length; i++) {
        var lop = "";
        if (menu[i].ma === trangDangChon) lop = "Dang_chon";
        html += '<li><a href="' + menu[i].link + '" class="' + lop + '">';
        html += '<img src="' + menu[i].icon + '" class="Icon_menu" alt="">';
        html += '<span>' + menu[i].ten + '</span></a></li>';
    }

    html += '</ul></nav>';

    if (phien) {
        html += '<a href="#" class="Dang_xuat" id="nutDangXuat">';
        html += '<img src="https://cdn-icons-png.flaticon.com/128/3917/3917349.png" class="Icon_menu" alt="">';
        html += '<span>Đăng xuất</span></a>';
    } else {
        html += '<a href="../Dang_nhap/Dang_nhap.html" class="Dang_xuat Dang_nhap_link">';
        html += '<img src="https://cdn-icons-png.flaticon.com/128/3917/3917349.png" class="Icon_menu" alt="">';
        html += '<span>Đăng nhập</span></a>';
    }

    oSidebar.innerHTML = html;

    if (phien) {
        document.getElementById("nutDangXuat").addEventListener("click", function (e) {
            e.preventDefault();
            dangXuat();
        });
    }
}

// ===== KHỞI TẠO DỮ LIỆU MẪU =====
// Lưu ý: KHÔNG seed TaiLieu — dữ liệu tài liệu do trang Tai_lieu tạo.
function khoiTaoDuLieu() {
    // 1) Tài khoản admin
    var dsNguoiDung = layDSNguoiDung();
    var coAdmin = false;
    for (var i = 0; i < dsNguoiDung.length; i++) {
        if (dsNguoiDung[i].TenDangNhap.toLowerCase() === "admin") {
            coAdmin = true; break;
        }
    }
    if (!coAdmin) {
        dsNguoiDung.push({
            MaNguoiDung: sinhMa(dsNguoiDung, "MaNguoiDung"),
            HoTen: "Quản trị viên",
            TenDangNhap: "admin",
            MatKhau: "123456",
            NgaySinh: "",
            AnhDaiDien: "",
            VaiTro: 2,
            TrangThai: "Hoạt động",
            NgayTao: new Date().toISOString()
        });
        luuDSNguoiDung(dsNguoiDung);
    }

    // 2) Bài thảo luận mẫu
    if (localStorage.getItem("BaiThaoLuan") === null) {
        var bayGio = Date.now();
        luuDS("BaiThaoLuan", [
            { MaBai: 1, MaNguoiDung: 99, TenNguoiDang: "Mai Yến Nhi",
              TieuDe: "Có nên học thêm vào cuối tuần không?",
              NoiDung: "Mình đang phân vân không biết nên học thêm cuối tuần hay tự học ở nhà.",
              LienKetDinhKem: "", PhamVi: "Public", TrangThai: "Công khai",
              NgayTao: new Date(bayGio - 2 * 3600 * 1000).toISOString() },
            { MaBai: 2, MaNguoiDung: 98, TenNguoiDang: "Phạm Quỳnh Chi",
              TieuDe: "Chia sẻ tài liệu ôn thi giữa kỳ",
              NoiDung: "Mọi người tham khảo bộ tài liệu ôn thi giữa kỳ mình vừa tổng hợp nhé.",
              LienKetDinhKem: "", PhamVi: "Public", TrangThai: "Công khai",
              NgayTao: new Date(bayGio - 4 * 3600 * 1000).toISOString() },
            { MaBai: 3, MaNguoiDung: 97, TenNguoiDang: "Trần Thị B",
              TieuDe: "Cách học hiệu quả môn Lập trình?",
              NoiDung: "Ai có kinh nghiệm học lập trình hiệu quả chia sẻ giúp mình với ạ.",
              LienKetDinhKem: "", PhamVi: "Public", TrangThai: "Công khai",
              NgayTao: new Date(bayGio - 5 * 3600 * 1000).toISOString() }
        ]);
    }

    // 3) Các bảng rỗng
    if (localStorage.getItem("TuongTac") === null) luuDS("TuongTac", []);
    if (localStorage.getItem("BinhLuan") === null) luuDS("BinhLuan", []);
    if (localStorage.getItem("BanBe") === null) luuDS("BanBe", []);
    if (localStorage.getItem("BaoCao") === null) luuDS("BaoCao", []);
    if (localStorage.getItem("LuuTaiLieu") === null) luuDS("LuuTaiLieu", []);
    // KHÔNG seed "TaiLieu" — để trống cho trang Tai_lieu tự quản lý
}

khoiTaoDuLieu();