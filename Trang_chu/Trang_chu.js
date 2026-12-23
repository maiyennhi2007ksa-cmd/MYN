// ================================================================
// TRANG_CHU.JS — Trang chủ (lấy động từ Thảo luận + Tài liệu)
// ================================================================

hienSidebar("trang_chu");

var phien = layPhien();

// ===== LỜI CHÀO =====
function hienLoiChao() {
    var oChao = document.getElementById("loiChao");
    var oMoTa = document.getElementById("moTaLoiChao");
    if (!oChao || !oMoTa) return;

    if (phien) {
        oChao.textContent = "Xin chào, " + (phien.HoTen || phien.TenDangNhap) + "!";
        oMoTa.textContent = "Chúc bạn có một ngày học tập hiệu quả cùng StudyConnect.";
    } else {
        oChao.textContent = "Chào mừng đến với StudyConnect!";
        oMoTa.textContent = "Đăng nhập để đăng bài, chia sẻ tài liệu và kết nối bạn bè.";
    }
}

// ===== HÀM ĐẾM =====
function demLike(maBai, dsTuongTac) {
    var dem = 0;
    for (var i = 0; i < dsTuongTac.length; i++) {
        if (dsTuongTac[i].MaBai === maBai &&
            dsTuongTac[i].LoaiTuongTac === 1) {
            dem++;
        }
    }
    return dem;
}

function demBinhLuan(maBai, dsBinhLuan) {
    var dem = 0;
    for (var i = 0; i < dsBinhLuan.length; i++) {
        if (dsBinhLuan[i].MaBai === maBai) dem++;
    }
    return dem;
}

// ===== BÀI THẢO LUẬN GẦN ĐÂY =====
function hienBaiGanDay() {
    var container = document.getElementById("danhSachBaiGanDay");
    if (!container) return;

    var dsBai = layDS("BaiThaoLuan");
    var dsTuongTac = layDS("TuongTac");
    var dsBinhLuan = layDS("BinhLuan");

    var dsHien = [];
    for (var i = 0; i < dsBai.length; i++) {
        if (coTheXemBai(dsBai[i], phien)) dsHien.push(dsBai[i]);
    }

    // Lọc theo ô tìm kiếm
    var tuKhoa = "";
    var oTim = document.getElementById("oTimKiem");
    if (oTim && oTim.value) tuKhoa = oTim.value.trim().toLowerCase();

    if (tuKhoa !== "") {
        var tam = [];
        for (var i = 0; i < dsHien.length; i++) {
            var b = dsHien[i];
            var tieuDe = (b.TieuDe || "").toLowerCase();
            var noiDung = (b.NoiDung || "").toLowerCase();
            if (tieuDe.indexOf(tuKhoa) !== -1 ||
                noiDung.indexOf(tuKhoa) !== -1) {
                tam.push(b);
            }
        }
        dsHien = tam;
    }

    // Mới nhất lên đầu
    dsHien.sort(function (a, b) {
        return new Date(b.NgayTao) - new Date(a.NgayTao);
    });

    if (dsHien.length > 5) dsHien = dsHien.slice(0, 5);

    if (dsHien.length === 0) {
        container.innerHTML =
            '<p class="rong">Chưa có bài thảo luận nào. ' +
            '<a href="../Thao_luan/Thao_luan.html">Đăng bài ngay →</a></p>';
        return;
    }

    var html = "";
    for (var i = 0; i < dsHien.length; i++) {
        var bai = dsHien[i];
        var soLike = demLike(bai.MaBai, dsTuongTac);
        var soBL = demBinhLuan(bai.MaBai, dsBinhLuan);

        html +=
            '<div class="Dong_bai">' +
                '<div class="Noi_dung_chinh">' +
                    '<a href="../Thao_luan/Thao_luan.html" class="Tieu_de_bai">' +
                        (bai.TieuDe || "Không có tiêu đề") +
                    '</a>' +
                    '<p class="Thong_tin_phu">' +
                        (bai.TenNguoiDang || "Người dùng") +
                        ' · ' + thoiGianTuongDoi(bai.NgayTao) +
                    '</p>' +
                '</div>' +
                '<div class="Chi_so">' +
                    '<span>👍 ' + soLike + '</span>' +
                    '<span>💬 ' + soBL + '</span>' +
                '</div>' +
            '</div>';
    }
    container.innerHTML = html;
}

// ===== TÀI LIỆU ĐỀ XUẤT — CHỈ LẤY TỪ TRANG TÀI LIỆU =====
function hienTaiLieuDeXuat() {
    var container = document.getElementById("luoiTaiLieu");
    if (!container) return;

    var dsTaiLieu = layDS("TaiLieu");

    var dsHien = [];
    for (var i = 0; i < dsTaiLieu.length; i++) {
        if (coTheXemTaiLieu(dsTaiLieu[i], phien)) dsHien.push(dsTaiLieu[i]);
    }

    // Lọc theo ô tìm kiếm
    var tuKhoa = "";
    var oTim = document.getElementById("oTimKiem");
    if (oTim && oTim.value) tuKhoa = oTim.value.trim().toLowerCase();

    if (tuKhoa !== "") {
        var tam = [];
        for (var i = 0; i < dsHien.length; i++) {
            var tl = dsHien[i];
            var ten = (tl.TenTaiLieu || tl.TieuDe || "").toLowerCase();
            if (ten.indexOf(tuKhoa) !== -1) tam.push(tl);
        }
        dsHien = tam;
    }

    // Mới nhất lên đầu
    dsHien.sort(function (a, b) {
        return new Date(b.NgayTao || 0) - new Date(a.NgayTao || 0);
    });

    if (dsHien.length > 4) dsHien = dsHien.slice(0, 4);

    if (dsHien.length === 0) {
        container.innerHTML =
            '<p class="rong">Chưa có tài liệu nào. ' +
            '<a href="../Tai_lieu/Tai_lieu.html">Đăng tài liệu ngay →</a></p>';
        return;
    }

    var html = "";
    for (var i = 0; i < dsHien.length; i++) {
        var tl = dsHien[i];

        var ten = tl.TenTaiLieu || tl.TieuDe || "Tài liệu";
        var dinhDang = (tl.DinhDang || tl.LoaiFile || tl.Loai || "FILE").toUpperCase();
        var dungLuong = tl.DungLuong || tl.KichThuoc || "";

        // Chỉ hiện định dạng 1 lần, không lặp "PDF · PDF · 2.5 MB"
        var moTa = dinhDang;
        if (dungLuong !== "") moTa += " · " + dungLuong;

        var lopNhan = "Nhan_dinh_dang " + dinhDang.toLowerCase();

        html +=
            '<a href="../Tai_lieu/Tai_lieu.html" class="The_tai_lieu">' +
                '<span class="' + lopNhan + '">' + dinhDang + '</span>' +
                '<span class="Ten_tai_lieu_gon">' + ten + '</span>' +
                '<span class="Thong_tin_tai_lieu">' + moTa + '</span>' +
            '</a>';
    }
    container.innerHTML = html;
}

// ===== TÌM KIẾM =====
var oTimKiem = document.getElementById("oTimKiem");
if (oTimKiem) {
    oTimKiem.addEventListener("input", function () {
        hienBaiGanDay();
        hienTaiLieuDeXuat();
    });
}

// ===== CHẠY LẦN ĐẦU =====
hienLoiChao();
hienBaiGanDay();
hienTaiLieuDeXuat();