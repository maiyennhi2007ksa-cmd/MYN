// ================================================================
// THAO_LUAN.JS — Trang Thảo luận (bản đầy đủ)
// Khách: chỉ xem Public + không thấy nút tương tác
// Người đăng nhập: đầy đủ chức năng
// ================================================================

hienSidebar("thao_luan");

var phien = layPhien();
var boLoc = { tuKhoa: "", phamVi: "all", sapXep: "moi_nhat" };
var maBaiDangSua = null;

// ================================================================
// 1. ĐĂNG BÀI MỚI
// ================================================================
document.getElementById("nutDangBai").addEventListener("click", function () {
    if (!phien) {
        alert("Vui lòng đăng nhập để đăng bài!");
        window.location.href = "../Dang_nhap/Dang_nhap.html";
        return;
    }

    var tieuDe = document.getElementById("tieuDeBai").value.trim();
    var noiDung = document.getElementById("noiDungBai").value.trim();
    var lienKet = document.getElementById("lienKetBai").value.trim();
    var phamVi = document.getElementById("phamViBai").value;

    if (tieuDe === "" || noiDung === "") {
        alert("Tiêu đề và nội dung không được bỏ trống!");
        return;
    }

    var dsBai = layDS("BaiThaoLuan");
    var trangThai = "Chờ duyệt";
    var maNguoiDuyet = null;
    if (phien.VaiTro === 2) {
        trangThai = "Công khai";
        maNguoiDuyet = phien.MaNguoiDung;
    }

    dsBai.push({
        MaBai: sinhMa(dsBai, "MaBai"),
        MaNguoiDung: phien.MaNguoiDung,
        TenNguoiDang: phien.HoTen,
        TieuDe: tieuDe,
        NoiDung: noiDung,
        LienKetDinhKem: lienKet,
        PhamVi: phamVi,
        TrangThai: trangThai,
        MaNguoiDuyet: maNguoiDuyet,
        NgayTao: new Date().toISOString()
    });
    luuDS("BaiThaoLuan", dsBai);

    document.getElementById("tieuDeBai").value = "";
    document.getElementById("noiDungBai").value = "";
    document.getElementById("lienKetBai").value = "";

    if (phien.VaiTro === 2) alert("Đăng bài thành công (Công khai)!");
    else alert("Đăng bài thành công (đang Chờ duyệt)!");

    hienDanhSachBai();
    hienKhuKiemDuyet();
});

// ================================================================
// 2. TÌM KIẾM / LỌC / SẮP XẾP
// ================================================================
document.getElementById("oTimKiem").addEventListener("input", function () {
    boLoc.tuKhoa = this.value.trim().toLowerCase();
    hienDanhSachBai();
});

var cacTabLoc = document.querySelectorAll("#danhSachBai .Tab_loc");
for (var i = 0; i < cacTabLoc.length; i++) {
    cacTabLoc[i].addEventListener("click", function () {
        for (var j = 0; j < cacTabLoc.length; j++) {
            cacTabLoc[j].classList.remove("Dang_loc");
        }
        this.classList.add("Dang_loc");
        var ten = this.textContent.trim();
        if (ten === "Tất cả") boLoc.phamVi = "all";
        else boLoc.phamVi = ten;
        hienDanhSachBai();
    });
}

document.getElementById("boLocSapXep").addEventListener("change", function () {
    boLoc.sapXep = this.value;
    hienDanhSachBai();
});

// ================================================================
// 3. HÀM ĐẾM
// ================================================================
function demLike(maBai, dsTuongTac) {
    var dem = 0;
    for (var i = 0; i < dsTuongTac.length; i++) {
        if (dsTuongTac[i].MaBai === maBai && dsTuongTac[i].LoaiTuongTac === 1) dem++;
    }
    return dem;
}

function demDislike(maBai, dsTuongTac) {
    var dem = 0;
    for (var i = 0; i < dsTuongTac.length; i++) {
        if (dsTuongTac[i].MaBai === maBai && dsTuongTac[i].LoaiTuongTac === 2) dem++;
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

// ================================================================
// 4. HIỂN THỊ DANH SÁCH BÀI
// ================================================================
function hienDanhSachBai() {
    var container = document.getElementById("danhSachBai");

    var cacBaiCu = container.querySelectorAll("article");
    for (var i = 0; i < cacBaiCu.length; i++) cacBaiCu[i].remove();
    var cacRongCu = container.querySelectorAll(".Bai_rong");
    for (var i = 0; i < cacRongCu.length; i++) cacRongCu[i].remove();

    var dsBai = layDS("BaiThaoLuan");
    var dsTuongTac = layDS("TuongTac");
    var dsBinhLuan = layDS("BinhLuan");

    // Lọc theo quyền xem
    var dsHien = [];
    for (var i = 0; i < dsBai.length; i++) {
        if (coTheXemBai(dsBai[i], phien)) dsHien.push(dsBai[i]);
    }

    // Lọc theo phạm vi
    if (boLoc.phamVi !== "all") {
        var tam = [];
        for (var i = 0; i < dsHien.length; i++) {
            if (dsHien[i].PhamVi === boLoc.phamVi) tam.push(dsHien[i]);
        }
        dsHien = tam;
    }

    // Lọc theo từ khóa
    if (boLoc.tuKhoa !== "") {
        var tam = [];
        for (var i = 0; i < dsHien.length; i++) {
            var b = dsHien[i];
            if (b.TieuDe.toLowerCase().indexOf(boLoc.tuKhoa) !== -1 ||
                b.NoiDung.toLowerCase().indexOf(boLoc.tuKhoa) !== -1) {
                tam.push(b);
            }
        }
        dsHien = tam;
    }

    // Sắp xếp
    if (boLoc.sapXep === "moi_nhat") {
        dsHien.sort(function (a, b) {
            return new Date(b.NgayTao) - new Date(a.NgayTao);
        });
    } else if (boLoc.sapXep === "huu_ich") {
        dsHien.sort(function (a, b) {
            return demLike(b.MaBai, dsTuongTac) - demLike(a.MaBai, dsTuongTac);
        });
    } else {
        dsHien.sort(function (a, b) {
            var diemA = demLike(a.MaBai, dsTuongTac) + demBinhLuan(a.MaBai, dsBinhLuan);
            var diemB = demLike(b.MaBai, dsTuongTac) + demBinhLuan(b.MaBai, dsBinhLuan);
            return diemB - diemA;
        });
    }

    if (dsHien.length === 0) {
        var p = document.createElement("p");
        p.className = "Bai_rong";
        p.textContent = "Chưa có bài thảo luận nào phù hợp.";
        p.style.cssText = "text-align:center;color:#8499aa;";
        container.appendChild(p);
        return;
    }

    for (var i = 0; i < dsHien.length; i++) {
        container.appendChild(taoBai(dsHien[i], dsTuongTac, dsBinhLuan));
    }

    ganSuKienBai();
}

// ================================================================
// 5. TẠO 1 ARTICLE BÀI THẢO LUẬN
// ================================================================
function taoBai(bai, dsTuongTac, dsBinhLuan) {
    var soLike = demLike(bai.MaBai, dsTuongTac);
    var soDislike = demDislike(bai.MaBai, dsTuongTac);
    var soBinhLuan = demBinhLuan(bai.MaBai, dsBinhLuan);

    var ttCuaToi = null;
    if (phien) {
        for (var i = 0; i < dsTuongTac.length; i++) {
            if (dsTuongTac[i].MaBai === bai.MaBai &&
                dsTuongTac[i].MaNguoiDung === phien.MaNguoiDung) {
                ttCuaToi = dsTuongTac[i];
                break;
            }
        }
    }
    var lopLike = (ttCuaToi && ttCuaToi.LoaiTuongTac === 1) ? "Dang_chon_tt" : "";
    var lopDislike = (ttCuaToi && ttCuaToi.LoaiTuongTac === 2) ? "Dang_chon_tt" : "";

    var nhanTrangThai = "";
    if (bai.TrangThai !== "Công khai") {
        nhanTrangThai = '<span style="color:#e07a38;font-weight:bold;">[' +
                        bai.TrangThai + ']</span> ';
    }

    // Nút thao tác của tác giả
    var nutTacGia = "";
    if (phien && bai.MaNguoiDung === phien.MaNguoiDung) {
        nutTacGia += '<button type="button" class="Nut_nho nutSuaBai" data-id="' +
                     bai.MaBai + '">✏️ Sửa</button> ';
    }
    if (phien && (bai.MaNguoiDung === phien.MaNguoiDung || phien.VaiTro === 2)) {
        nutTacGia += '<button type="button" class="Nut_nho Nut_xoa nutXoaBai" data-id="' +
                     bai.MaBai + '">🗑 Xóa</button>';
    }

    // Nút báo cáo (chỉ hiện với người khác đã đăng nhập)
    var nutBaoCao = "";
    if (phien && bai.MaNguoiDung !== phien.MaNguoiDung) {
        nutBaoCao = '<button type="button" class="Nut_nho Nut_xoa nutBaoCaoBai" data-id="' +
                    bai.MaBai + '">🚩 Báo cáo</button>';
    }

    // Thanh kiểm duyệt: chỉ hiện với admin, bài chưa công khai
    var nutKiemDuyet = "";
    if (phien && phien.VaiTro === 2 && bai.TrangThai !== "Công khai") {
        nutKiemDuyet =
            '<div class="Thanh_kiem_duyet">' +
                '<b style="font-size:12px;">Kiểm duyệt:</b>' +
                '<button type="button" class="Nut_nho Nut_duyet NutDuyetBai" data-id="' + bai.MaBai + '">✅ Duyệt</button>' +
                '<button type="button" class="Nut_nho Nut_cam NutYeuCauSua" data-id="' + bai.MaBai + '">✏️ Yêu cầu sửa</button>' +
                '<button type="button" class="Nut_nho Nut_xoa NutTuChoiBai" data-id="' + bai.MaBai + '">❌ Từ chối</button>' +
            '</div>';
    }

    // KHU VỰC TƯƠNG TÁC — chỉ hiện nút khi đã đăng nhập
    var khuTuongTac = "";
    if (phien) {
        khuTuongTac =
            '<div class="Tuong_tac">' +
                '<div class="Nhom_like_dislike">' +
                    '<button type="button" class="Nut_tuong_tac nutLike ' + lopLike + '" data-id="' + bai.MaBai + '">👍 Like (' + soLike + ')</button>' +
                    '<button type="button" class="Nut_tuong_tac nutDislike ' + lopDislike + '" data-id="' + bai.MaBai + '">👎 Dislike (' + soDislike + ')</button>' +
                '</div>' +
                '<button type="button" class="Nut_tuong_tac nutToggleBL" data-id="' + bai.MaBai + '">💬 Bình luận (' + soBinhLuan + ')</button>' +
            '</div>';
    } else {
        // Khách: hiện số đếm + lời nhắc đăng nhập
        khuTuongTac =
            '<div class="Tuong_tac">' +
                '<span style="font-size:12px;color:#8499aa;">👍 ' + soLike +
                    ' · 👎 ' + soDislike + ' · 💬 ' + soBinhLuan + '</span>' +
                '<span style="font-size:12px;color:#8499aa;">🔒 ' +
                    '<a href="../Dang_nhap/Dang_nhap.html" style="color:#3c84ec;font-weight:bold;">Đăng nhập</a>' +
                    ' để tương tác</span>' +
            '</div>';
    }

    // Ô viết bình luận — chỉ hiện khi đã đăng nhập
    var oVietBinhLuan = "";
    if (phien) {
        oVietBinhLuan =
            '<div class="O_viet_binh_luan">' +
                '<input type="text" class="inputBinhLuan" data-id="' + bai.MaBai + '" placeholder="Viết bình luận...">' +
                '<button type="button" class="Nut_gui_bl nutGuiBinhLuan" data-id="' + bai.MaBai + '">Gửi</button>' +
            '</div>';
    }

    // Render bình luận gốc
    var htmlBinhLuan = "";
    var dsBLGoc = [];
    for (var i = 0; i < dsBinhLuan.length; i++) {
        if (dsBinhLuan[i].MaBai === bai.MaBai && !dsBinhLuan[i].MaBinhLuanCha) {
            dsBLGoc.push(dsBinhLuan[i]);
        }
    }
    for (var i = 0; i < dsBLGoc.length; i++) {
        htmlBinhLuan += taoBinhLuan(dsBLGoc[i], dsBinhLuan);
    }

    var article = document.createElement("article");
    article.className = "Bai_thao_luan";
    article.innerHTML =
        '<div class="Dau_bai">' +
            '<div class="Thong_tin_bai">' +
                '<div class="Avatar"><img src="https://cdn-icons-png.flaticon.com/128/3917/3917559.png" class="Icon_nho" alt=""></div>' +
                '<div class="Nguoi_dang">' +
                    '<b>' + (bai.TenNguoiDang || "Người dùng") + '</b>' +
                    '<p>' + thoiGianHienThi(bai.NgayTao) + ' · ' + bai.PhamVi + '</p>' +
                '</div>' +
            '</div>' +
            '<div>' + nutTacGia + ' ' + nutBaoCao + '</div>' +
        '</div>' +
        '<h4 class="Tieu_de_bai_thao_luan">' + nhanTrangThai + bai.TieuDe + '</h4>' +
        '<div class="Noi_dung_bai">' + bai.NoiDung + '</div>' +
        taoKhungDinhKem(bai.LienKetDinhKem) +
        nutKiemDuyet +
        khuTuongTac +
        '<div class="Khu_vuc_binh_luan" id="khuBL-' + bai.MaBai + '">' +
            '<div class="Danh_sach_bl">' + htmlBinhLuan + '</div>' +
            oVietBinhLuan +
        '</div>';

    return article;
}

// ================================================================
// 6. TẠO HTML CHO 1 BÌNH LUẬN (kèm câu trả lời con)
// ================================================================
function taoBinhLuan(bl, dsBinhLuan) {
    // Câu trả lời con
    var conHTML = "";
    for (var i = 0; i < dsBinhLuan.length; i++) {
        if (dsBinhLuan[i].MaBinhLuanCha === bl.MaBinhLuan) {
            var c = dsBinhLuan[i];
            var nutBC = "";
            if (phien && c.MaNguoiDung !== phien.MaNguoiDung) {
                nutBC = ' <button type="button" class="Nut_nho Nut_xoa nutBaoCaoBL" data-id="' +
                        c.MaBinhLuan + '">🚩</button>';
            }
            conHTML +=
                '<div class="Khung_binh_luan_mau Binh_luan_con">' +
                    '<div class="Avatar_nho"><img src="https://cdn-icons-png.flaticon.com/128/3917/3917559.png" class="Icon_rat_nho" alt=""></div>' +
                    '<div class="Noi_dung_bl">' +
                        '<b>' + (c.TenNguoiBinhLuan || "Người dùng") + '</b>' +
                        '<p>' + c.NoiDung + '</p>' +
                        '<span>' + thoiGianHienThi(c.NgayTao) + '</span>' + nutBC +
                    '</div>' +
                '</div>';
        }
    }

    // Nút báo cáo cho bình luận gốc
    var nutBaoCao = "";
    if (phien && bl.MaNguoiDung !== phien.MaNguoiDung) {
        nutBaoCao = '<button type="button" class="Nut_nho Nut_xoa nutBaoCaoBL" data-id="' +
                    bl.MaBinhLuan + '">🚩</button>';
    }

    // Nút Trả lời + ô trả lời — chỉ hiện khi đã đăng nhập
    var nutTraLoi = "";
    var oTraLoi = "";
    if (phien) {
        nutTraLoi = ' <button type="button" class="Tra_loi_bl nutTraLoi" data-id="' +
                    bl.MaBinhLuan + '">Trả lời</button>';
        oTraLoi =
            '<div class="O_tra_loi" id="oTraLoi-' + bl.MaBinhLuan + '" style="display:none;margin-top:6px;">' +
                '<div class="O_viet_binh_luan">' +
                    '<input type="text" class="inputTraLoi" data-cha="' + bl.MaBinhLuan + '" data-bai="' + bl.MaBai + '" placeholder="Trả lời...">' +
                    '<button type="button" class="Nut_gui_bl nutGuiTraLoi" data-cha="' + bl.MaBinhLuan + '" data-bai="' + bl.MaBai + '">Gửi</button>' +
                '</div>' +
            '</div>';
    }

    return '<div class="Khung_binh_luan_mau">' +
        '<div class="Avatar_nho"><img src="https://cdn-icons-png.flaticon.com/128/3917/3917559.png" class="Icon_rat_nho" alt=""></div>' +
        '<div class="Noi_dung_bl" style="flex:1;">' +
            '<b>' + (bl.TenNguoiBinhLuan || "Người dùng") + '</b>' +
            '<p>' + bl.NoiDung + '</p>' +
            '<span>' + thoiGianHienThi(bl.NgayTao) + '</span>' +
            nutTraLoi +
            ' ' + nutBaoCao +
            oTraLoi +
        '</div>' +
    '</div>' + conHTML;
}

// ================================================================
// 7. GẮN SỰ KIỆN CHO CÁC NÚT TRONG BÀI
// ================================================================
function ganSuKienBai() {
    // Like
    var cacNutLike = document.querySelectorAll(".nutLike");
    for (var i = 0; i < cacNutLike.length; i++) {
        cacNutLike[i].addEventListener("click", function () {
            if (!phien) { alert("Vui lòng đăng nhập!"); return; }
            xuLyTuongTac(parseInt(this.dataset.id), 1);
        });
    }

    // Dislike
    var cacNutDislike = document.querySelectorAll(".nutDislike");
    for (var i = 0; i < cacNutDislike.length; i++) {
        cacNutDislike[i].addEventListener("click", function () {
            if (!phien) { alert("Vui lòng đăng nhập!"); return; }
            xuLyTuongTac(parseInt(this.dataset.id), 2);
        });
    }

    // Toggle hiện/ẩn bình luận
    var cacNutToggleBL = document.querySelectorAll(".nutToggleBL");
    for (var i = 0; i < cacNutToggleBL.length; i++) {
        cacNutToggleBL[i].addEventListener("click", function () {
            var khu = document.getElementById("khuBL-" + this.dataset.id);
            if (khu.style.display === "none") khu.style.display = "block";
            else khu.style.display = "none";
        });
    }

    // Gửi bình luận
    var cacNutGuiBL = document.querySelectorAll(".nutGuiBinhLuan");
    for (var i = 0; i < cacNutGuiBL.length; i++) {
        cacNutGuiBL[i].addEventListener("click", function () {
            if (!phien) { alert("Vui lòng đăng nhập để bình luận!"); return; }
            var maBai = parseInt(this.dataset.id);
            var oInput = document.querySelector('.inputBinhLuan[data-id="' + maBai + '"]');
            if (!oInput.value.trim()) {
                alert("Nội dung bình luận không được bỏ trống!");
                return;
            }
            luuBinhLuan(maBai, oInput.value.trim(), null);
        });
    }

    // Nút Trả lời (mở ô nhập)
    var cacNutTraLoi = document.querySelectorAll(".nutTraLoi");
    for (var i = 0; i < cacNutTraLoi.length; i++) {
        cacNutTraLoi[i].addEventListener("click", function () {
            var o = document.getElementById("oTraLoi-" + this.dataset.id);
            if (o.style.display === "none") o.style.display = "block";
            else o.style.display = "none";
        });
    }

    // Gửi trả lời
    var cacNutGuiTraLoi = document.querySelectorAll(".nutGuiTraLoi");
    for (var i = 0; i < cacNutGuiTraLoi.length; i++) {
        cacNutGuiTraLoi[i].addEventListener("click", function () {
            if (!phien) { alert("Vui lòng đăng nhập!"); return; }
            var maBai = parseInt(this.dataset.bai);
            var maCha = parseInt(this.dataset.cha);
            var oInput = document.querySelector('.inputTraLoi[data-cha="' + maCha + '"]');
            if (!oInput.value.trim()) {
                alert("Nội dung trả lời không được bỏ trống!");
                return;
            }
            luuBinhLuan(maBai, oInput.value.trim(), maCha);
        });
    }

    // Nút Sửa bài
    var cacNutSua = document.querySelectorAll(".nutSuaBai");
    for (var i = 0; i < cacNutSua.length; i++) {
        cacNutSua[i].addEventListener("click", function () {
            moModalSuaBai(parseInt(this.dataset.id));
        });
    }

    // Nút Xóa bài
    var cacNutXoa = document.querySelectorAll(".nutXoaBai");
    for (var i = 0; i < cacNutXoa.length; i++) {
        cacNutXoa[i].addEventListener("click", function () {
            if (!confirm("Bạn có chắc muốn xóa bài thảo luận này?")) return;
            xoaBai(parseInt(this.dataset.id));
        });
    }

    // Báo cáo bài
    var cacNutBaoCaoBai = document.querySelectorAll(".nutBaoCaoBai");
    for (var i = 0; i < cacNutBaoCaoBai.length; i++) {
        cacNutBaoCaoBai[i].addEventListener("click", function () {
            guiBaoCao("Bai", parseInt(this.dataset.id));
        });
    }

    // Báo cáo bình luận
    var cacNutBaoCaoBL = document.querySelectorAll(".nutBaoCaoBL");
    for (var i = 0; i < cacNutBaoCaoBL.length; i++) {
        cacNutBaoCaoBL[i].addEventListener("click", function () {
            guiBaoCao("BinhLuan", parseInt(this.dataset.id));
        });
    }

    // Nút kiểm duyệt trên mỗi bài
    var cacNutDuyet = document.querySelectorAll(".NutDuyetBai");
    for (var i = 0; i < cacNutDuyet.length; i++) {
        cacNutDuyet[i].addEventListener("click", function () {
            xuLyKiemDuyet(parseInt(this.dataset.id), "Công khai");
        });
    }
    var cacNutYeuCau = document.querySelectorAll(".NutYeuCauSua");
    for (var i = 0; i < cacNutYeuCau.length; i++) {
        cacNutYeuCau[i].addEventListener("click", function () {
            xuLyKiemDuyet(parseInt(this.dataset.id), "Yêu cầu sửa");
        });
    }
    var cacNutTuChoi = document.querySelectorAll(".NutTuChoiBai");
    for (var i = 0; i < cacNutTuChoi.length; i++) {
        cacNutTuChoi[i].addEventListener("click", function () {
            xuLyKiemDuyet(parseInt(this.dataset.id), "Bị từ chối");
        });
    }
}

// ================================================================
// 8. XỬ LÝ LIKE / DISLIKE
// ================================================================
function xuLyTuongTac(maBai, loai) {
    var dsTuongTac = layDS("TuongTac");

    var viTri = -1;
    for (var i = 0; i < dsTuongTac.length; i++) {
        if (dsTuongTac[i].MaBai === maBai &&
            dsTuongTac[i].MaNguoiDung === phien.MaNguoiDung) {
            viTri = i;
            break;
        }
    }

    if (viTri === -1) {
        dsTuongTac.push({
            MaNguoiDung: phien.MaNguoiDung,
            MaBai: maBai,
            LoaiTuongTac: loai,
            NgayTao: new Date().toISOString()
        });
    } else if (dsTuongTac[viTri].LoaiTuongTac === loai) {
        dsTuongTac.splice(viTri, 1);
    } else {
        dsTuongTac[viTri].LoaiTuongTac = loai;
    }

    luuDS("TuongTac", dsTuongTac);
    hienDanhSachBai();
}

// ================================================================
// 9. LƯU BÌNH LUẬN
// ================================================================
function luuBinhLuan(maBai, noiDung, maCha) {
    var dsBinhLuan = layDS("BinhLuan");
    dsBinhLuan.push({
        MaBinhLuan: sinhMa(dsBinhLuan, "MaBinhLuan"),
        MaBai: maBai,
        MaNguoiDung: phien.MaNguoiDung,
        TenNguoiBinhLuan: phien.HoTen,
        MaBinhLuanCha: maCha,
        NoiDung: noiDung,
        NgayTao: new Date().toISOString()
    });
    luuDS("BinhLuan", dsBinhLuan);
    hienDanhSachBai();
}

// ================================================================
// 10. SỬA BÀI
// ================================================================
function moModalSuaBai(maBai) {
    var dsBai = layDS("BaiThaoLuan");
    var bai = null;
    for (var i = 0; i < dsBai.length; i++) {
        if (dsBai[i].MaBai === maBai) { bai = dsBai[i]; break; }
    }
    if (!bai) return;

    maBaiDangSua = maBai;
    document.getElementById("suaTieuDe").value = bai.TieuDe;
    document.getElementById("suaNoiDung").value = bai.NoiDung;
    document.getElementById("suaLienKet").value = bai.LienKetDinhKem || "";
    document.getElementById("suaPhamVi").value = bai.PhamVi;
    document.getElementById("modalSuaBai").classList.add("Mo");
}

document.getElementById("huySua").addEventListener("click", function () {
    document.getElementById("modalSuaBai").classList.remove("Mo");
    maBaiDangSua = null;
});

document.getElementById("luuSua").addEventListener("click", function () {
    if (!maBaiDangSua) return;

    var tieuDe = document.getElementById("suaTieuDe").value.trim();
    var noiDung = document.getElementById("suaNoiDung").value.trim();
    if (tieuDe === "" || noiDung === "") {
        alert("Tiêu đề và nội dung không được bỏ trống!");
        return;
    }

    var dsBai = layDS("BaiThaoLuan");
    for (var i = 0; i < dsBai.length; i++) {
        if (dsBai[i].MaBai === maBaiDangSua) {
            dsBai[i].TieuDe = tieuDe;
            dsBai[i].NoiDung = noiDung;
            dsBai[i].LienKetDinhKem = document.getElementById("suaLienKet").value.trim();
            dsBai[i].PhamVi = document.getElementById("suaPhamVi").value;
            if (phien.VaiTro !== 2) dsBai[i].TrangThai = "Chờ duyệt";
            break;
        }
    }
    luuDS("BaiThaoLuan", dsBai);

    document.getElementById("modalSuaBai").classList.remove("Mo");
    maBaiDangSua = null;
    alert("Đã lưu thay đổi!");
    hienDanhSachBai();
    hienKhuKiemDuyet();
});

// ================================================================
// 11. XÓA BÀI
// ================================================================
function xoaBai(maBai) {
    var dsBai = layDS("BaiThaoLuan");
    var tam = [];
    for (var i = 0; i < dsBai.length; i++) {
        if (dsBai[i].MaBai !== maBai) tam.push(dsBai[i]);
    }
    luuDS("BaiThaoLuan", tam);

    var dsBL = layDS("BinhLuan");
    tam = [];
    for (var i = 0; i < dsBL.length; i++) {
        if (dsBL[i].MaBai !== maBai) tam.push(dsBL[i]);
    }
    luuDS("BinhLuan", tam);

    var dsTT = layDS("TuongTac");
    tam = [];
    for (var i = 0; i < dsTT.length; i++) {
        if (dsTT[i].MaBai !== maBai) tam.push(dsTT[i]);
    }
    luuDS("TuongTac", tam);

    hienDanhSachBai();
    hienKhuKiemDuyet();
}

// ================================================================
// 12. KIỂM DUYỆT BÀI
// ================================================================
function xuLyKiemDuyet(maBai, trangThaiMoi) {
    if (!phien || phien.VaiTro !== 2) {
        alert("Bạn không có quyền kiểm duyệt!");
        return;
    }

    var dsBai = layDS("BaiThaoLuan");
    for (var i = 0; i < dsBai.length; i++) {
        if (dsBai[i].MaBai === maBai) {
            dsBai[i].TrangThai = trangThaiMoi;
            dsBai[i].MaNguoiDuyet = phien.MaNguoiDung;
            break;
        }
    }
    luuDS("BaiThaoLuan", dsBai);
    alert("Đã cập nhật: " + trangThaiMoi);
    hienDanhSachBai();
    hienKhuKiemDuyet();
}

// ================================================================
// 13. BÁO CÁO
// ================================================================
function guiBaoCao(loaiDoiTuong, maDoiTuong) {
    if (!phien) { alert("Vui lòng đăng nhập!"); return; }
    var lyDo = prompt("Nhập lý do báo cáo (Spam / Nội dung xấu / Khác):");
    if (!lyDo || lyDo.trim() === "") return;

    var dsBaoCao = layDS("BaoCao");
    dsBaoCao.push({
        MaBaoCao: sinhMa(dsBaoCao, "MaBaoCao"),
        MaNguoiBaoCao: phien.MaNguoiDung,
        TenNguoiBaoCao: phien.HoTen,
        LoaiDoiTuong: loaiDoiTuong,
        MaDoiTuong: maDoiTuong,
        LyDo: lyDo.trim(),
        TrangThai: "Cho",
        KetQua: "",
        NgayTao: new Date().toISOString(),
        MaNguoiXuLy: null,
        NgayXuLy: null
    });
    luuDS("BaoCao", dsBaoCao);
    alert("Đã gửi báo cáo. Cảm ơn bạn!");
    hienKhuKiemDuyet();
}

// ================================================================
// 14. MỨC ĐỘ ƯU TIÊN
// ================================================================
function tinhUuTienChoDuyet(ngayTao) {
    var gio = (Date.now() - new Date(ngayTao).getTime()) / 3600000;
    if (gio > 24) return "Cao";
    if (gio > 4) return "Trung bình";
    return "Thấp";
}

function tinhUuTienBaoCao(bc, dsBaoCao) {
    var soLan = 0;
    for (var i = 0; i < dsBaoCao.length; i++) {
        if (dsBaoCao[i].TrangThai === "Cho" &&
            dsBaoCao[i].LoaiDoiTuong === bc.LoaiDoiTuong &&
            dsBaoCao[i].MaDoiTuong === bc.MaDoiTuong) {
            soLan++;
        }
    }
    if (soLan >= 2) return "Cao";
    var gio = (Date.now() - new Date(bc.NgayTao).getTime()) / 3600000;
    if (gio > 24) return "Cao";
    if (gio > 4) return "Trung bình";
    return "Thấp";
}

function lopUuTien(muc) {
    if (muc === "Cao") return "Nut_xoa";
    if (muc === "Trung bình") return "Nut_cam";
    return "Nut_xam";
}

// ================================================================
// 15. KHU VỰC KIỂM DUYỆT
// ================================================================
function hienKhuKiemDuyet() {
    var khu = document.getElementById("khuKiemDuyet");
    if (!phien || phien.VaiTro !== 2) {
        khu.style.display = "none";
        return;
    }
    khu.style.display = "block";

    var cacTab = document.querySelectorAll("#khuKiemDuyet .Tab_loc");
    for (var i = 0; i < cacTab.length; i++) {
        cacTab[i].onclick = function () {
            for (var j = 0; j < cacTab.length; j++) cacTab[j].classList.remove("Dang_loc");
            this.classList.add("Dang_loc");
            hienNoiDungKiemDuyet(this.dataset.kd);
        };
    }

    var tabDangChon = document.querySelector("#khuKiemDuyet .Tab_loc.Dang_loc");
    if (tabDangChon) hienNoiDungKiemDuyet(tabDangChon.dataset.kd);
    else hienNoiDungKiemDuyet("cho_duyet");
}

function hienNoiDungKiemDuyet(loai) {
    var container = document.getElementById("noiDungKiemDuyet");

    // ===== Chờ duyệt =====
    if (loai === "cho_duyet") {
        var dsBai = layDS("BaiThaoLuan");
        var dsCho = [];
        for (var i = 0; i < dsBai.length; i++) {
            if (dsBai[i].TrangThai !== "Công khai") dsCho.push(dsBai[i]);
        }

        dsCho.sort(function (a, b) {
            return new Date(a.NgayTao) - new Date(b.NgayTao);
        });

        if (dsCho.length === 0) {
            container.innerHTML = '<p style="color:#8499aa;">Không có bài chờ duyệt.</p>';
            return;
        }

        var html = "";
        for (var i = 0; i < dsCho.length; i++) {
            var b = dsCho[i];
            var uuTien = tinhUuTienChoDuyet(b.NgayTao);
            var lopUT = lopUuTien(uuTien);

            var dsBC = layDS("BaoCao");
            var soBaoCao = 0;
            for (var j = 0; j < dsBC.length; j++) {
                if (dsBC[j].TrangThai === "Cho" &&
                    dsBC[j].LoaiDoiTuong === "Bai" &&
                    dsBC[j].MaDoiTuong === b.MaBai) soBaoCao++;
            }

            html += '<div class="Bai_thao_luan" style="margin-bottom:10px;">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
                    '<b>' + b.TieuDe + '</b>' +
                    '<span class="Nut_nho ' + lopUT + '" style="cursor:default;">Ưu tiên: ' + uuTien + '</span>' +
                '</div>' +
                '<p style="font-size:13px;color:#355d7a;margin:6px 0;">' + b.NoiDung + '</p>' +
                taoKhungDinhKem(b.LienKetDinhKem) +
                '<p style="font-size:12px;color:#8499aa;">' +
                    b.TenNguoiDang + ' · ' + b.PhamVi +
                    ' · <b style="color:#e07a38;">' + b.TrangThai + '</b>' +
                    (soBaoCao > 0 ? ' · 🚩 ' + soBaoCao + ' báo cáo' : '') +
                '</p>' +
                '<div style="display:flex;gap:6px;margin-top:8px;">' +
                    '<button type="button" class="Nut_nho Nut_duyet NutDuyetBai2" data-id="' + b.MaBai + '">✅ Duyệt</button>' +
                    '<button type="button" class="Nut_nho Nut_cam NutYeuCauSua2" data-id="' + b.MaBai + '">✏️ Yêu cầu sửa</button>' +
                    '<button type="button" class="Nut_nho Nut_xoa NutTuChoiBai2" data-id="' + b.MaBai + '">❌ Từ chối</button>' +
                '</div>' +
            '</div>';
        }
        container.innerHTML = html;

        var cacNutDuyet = document.querySelectorAll(".NutDuyetBai2");
        for (var i = 0; i < cacNutDuyet.length; i++) {
            cacNutDuyet[i].onclick = function () {
                xuLyKiemDuyet(parseInt(this.dataset.id), "Công khai");
            };
        }
        var cacNutYeuCau = document.querySelectorAll(".NutYeuCauSua2");
        for (var i = 0; i < cacNutYeuCau.length; i++) {
            cacNutYeuCau[i].onclick = function () {
                xuLyKiemDuyet(parseInt(this.dataset.id), "Yêu cầu sửa");
            };
        }
        var cacNutTuChoi = document.querySelectorAll(".NutTuChoiBai2");
        for (var i = 0; i < cacNutTuChoi.length; i++) {
            cacNutTuChoi[i].onclick = function () {
                xuLyKiemDuyet(parseInt(this.dataset.id), "Bị từ chối");
            };
        }

    // ===== Báo cáo =====
    } else if (loai === "bao_cao") {
        var dsBaoCao = layDS("BaoCao");
        var dsCho = [];
        for (var i = 0; i < dsBaoCao.length; i++) {
            if (dsBaoCao[i].TrangThai === "Cho") dsCho.push(dsBaoCao[i]);
        }

        dsCho.sort(function (a, b) {
            return new Date(a.NgayTao) - new Date(b.NgayTao);
        });

        if (dsCho.length === 0) {
            container.innerHTML = '<p style="color:#8499aa;">Không có báo cáo chờ xử lý.</p>';
            return;
        }

        var html = "";
        for (var i = 0; i < dsCho.length; i++) {
            var bc = dsCho[i];
            var moTaDoiTuong = "";

            if (bc.LoaiDoiTuong === "Bai") {
                var dsBai = layDS("BaiThaoLuan");
                for (var j = 0; j < dsBai.length; j++) {
                    if (dsBai[j].MaBai === bc.MaDoiTuong) {
                        moTaDoiTuong = 'Bài: "' + dsBai[j].TieuDe + '"';
                        break;
                    }
                }
                if (moTaDoiTuong === "") moTaDoiTuong = "Bài đã bị xóa";
            } else if (bc.LoaiDoiTuong === "BinhLuan") {
                var dsBL = layDS("BinhLuan");
                for (var j = 0; j < dsBL.length; j++) {
                    if (dsBL[j].MaBinhLuan === bc.MaDoiTuong) {
                        moTaDoiTuong = 'Bình luận: "' + dsBL[j].NoiDung + '"';
                        break;
                    }
                }
                if (moTaDoiTuong === "") moTaDoiTuong = "Bình luận đã bị xóa";
            } else {
                var dsTL = layDS("TaiLieu");
                for (var j = 0; j < dsTL.length; j++) {
                    if (dsTL[j].MaTaiLieu === bc.MaDoiTuong) {
                        moTaDoiTuong = 'Tài liệu: "' + dsTL[j].TenTaiLieu + '"';
                        break;
                    }
                }
                if (moTaDoiTuong === "") moTaDoiTuong = "Tài liệu đã bị xóa";
            }

            var uuTien = tinhUuTienBaoCao(bc, dsBaoCao);
            var lopUT = lopUuTien(uuTien);

            html += '<div class="Bai_thao_luan" style="margin-bottom:10px;">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
                    '<span style="font-size:12px;color:#8499aa;">Mã BC #' + bc.MaBaoCao + ' · ' + bc.TenNguoiBaoCao + ' · ' + thoiGianHienThi(bc.NgayTao) + '</span>' +
                    '<span class="Nut_nho ' + lopUT + '" style="cursor:default;">Ưu tiên: ' + uuTien + '</span>' +
                '</div>' +
                '<b>' + moTaDoiTuong + '</b>' +
                '<p style="font-size:13px;color:#d95353;margin:6px 0;">Lý do: ' + bc.LyDo + '</p>' +
                '<div style="display:flex;gap:6px;margin-top:8px;">' +
                    '<button type="button" class="Nut_nho Nut_xoa nutXuLyBC" data-id="' + bc.MaBaoCao + '" data-kq="Xoa">🗑 Xóa nội dung</button>' +
                    '<button type="button" class="Nut_nho Nut_cam nutXuLyBC" data-id="' + bc.MaBaoCao + '" data-kq="CanhCao">⚠ Cảnh cáo</button>' +
                    '<button type="button" class="Nut_nho Nut_xam nutXuLyBC" data-id="' + bc.MaBaoCao + '" data-kq="BoQua">Bỏ qua</button>' +
                '</div>' +
            '</div>';
        }
        container.innerHTML = html;

        var cacNutXuLy = document.querySelectorAll(".nutXuLyBC");
        for (var i = 0; i < cacNutXuLy.length; i++) {
            cacNutXuLy[i].onclick = function () {
                xuLyBaoCao(parseInt(this.dataset.id), this.dataset.kq);
            };
        }

    // ===== Thống kê =====
    } else {
        var dsBai = layDS("BaiThaoLuan");
        var dsTL = layDS("TaiLieu");
        var dsBC = layDS("BaoCao");
        var dsBL = layDS("BinhLuan");
        var dsTT = layDS("TuongTac");

        var soCho = 0, soCK = 0, soTC = 0, soBC = 0;
        for (var i = 0; i < dsBai.length; i++) {
            if (dsBai[i].TrangThai === "Chờ duyệt") soCho++;
            else if (dsBai[i].TrangThai === "Công khai") soCK++;
            else if (dsBai[i].TrangThai === "Bị từ chối") soTC++;
        }
        for (var i = 0; i < dsBC.length; i++) {
            if (dsBC[i].TrangThai === "Cho") soBC++;
        }

        var dsSapXep = dsBai.slice();
        dsSapXep.sort(function (a, b) {
            return demLike(b.MaBai, dsTT) - demLike(a.MaBai, dsTT);
        });
        var top3 = dsSapXep.slice(0, 3);

        var html = '<table class="Bang_thong_ke">' +
            '<thead><tr><th>Chỉ số</th><th>Giá trị</th></tr></thead><tbody>' +
            '<tr><td>Tổng bài thảo luận</td><td>' + dsBai.length + '</td></tr>' +
            '<tr><td>Bài chờ duyệt</td><td>' + soCho + '</td></tr>' +
            '<tr><td>Bài công khai</td><td>' + soCK + '</td></tr>' +
            '<tr><td>Bài bị từ chối</td><td>' + soTC + '</td></tr>' +
            '<tr><td>Báo cáo chờ xử lý</td><td>' + soBC + '</td></tr>' +
            '<tr><td>Tổng tài liệu</td><td>' + dsTL.length + '</td></tr>' +
            '<tr><td>Tổng bình luận</td><td>' + dsBL.length + '</td></tr>' +
            '<tr><td>Tổng lượt tương tác</td><td>' + dsTT.length + '</td></tr>' +
            '</tbody></table>';

        html += '<h4 style="margin:16px 0 8px;color:#153e5c;">🔥 Top 3 bài hữu ích (Like)</h4>';
        html += '<table class="Bang_thong_ke">' +
            '<thead><tr><th>Tiêu đề</th><th>Like</th></tr></thead><tbody>';
        for (var i = 0; i < top3.length; i++) {
            html += '<tr><td>' + top3[i].TieuDe + '</td><td>' +
                    demLike(top3[i].MaBai, dsTT) + '</td></tr>';
        }
        html += '</tbody></table>';

        container.innerHTML = html;
    }
}

// ================================================================
// 16. XỬ LÝ BÁO CÁO
// ================================================================
function xuLyBaoCao(maBaoCao, ketQua) {
    var dsBaoCao = layDS("BaoCao");
    for (var i = 0; i < dsBaoCao.length; i++) {
        if (dsBaoCao[i].MaBaoCao === maBaoCao) {
            if (ketQua === "Xoa") {
                if (dsBaoCao[i].LoaiDoiTuong === "Bai") {
                    xoaBai(dsBaoCao[i].MaDoiTuong);
                } else if (dsBaoCao[i].LoaiDoiTuong === "BinhLuan") {
                    var dsBL = layDS("BinhLuan");
                    var tam = [];
                    for (var j = 0; j < dsBL.length; j++) {
                        if (dsBL[j].MaBinhLuan !== dsBaoCao[i].MaDoiTuong) tam.push(dsBL[j]);
                    }
                    luuDS("BinhLuan", tam);
                } else if (dsBaoCao[i].LoaiDoiTuong === "TaiLieu") {
                    var dsTL = layDS("TaiLieu");
                    var tam = [];
                    for (var j = 0; j < dsTL.length; j++) {
                        if (dsTL[j].MaTaiLieu !== dsBaoCao[i].MaDoiTuong) tam.push(dsTL[j]);
                    }
                    luuDS("TaiLieu", tam);
                }
            }

            dsBaoCao[i].TrangThai = (ketQua === "BoQua") ? "BoQua" : "DaXuLy";
            dsBaoCao[i].KetQua = ketQua;
            dsBaoCao[i].MaNguoiXuLy = phien.MaNguoiDung;
            dsBaoCao[i].NgayXuLy = new Date().toISOString();
            break;
        }
    }
    luuDS("BaoCao", dsBaoCao);
    alert("Đã xử lý báo cáo!");
    hienKhuKiemDuyet();
    hienDanhSachBai();
}

// ================================================================
// CHẠY LẦN ĐẦU
// ================================================================
hienDanhSachBai();
hienKhuKiemDuyet();