ganDangXuat();
var phien = layPhien();
var oTim = document.getElementById("oTimKiem");
var vtSua = -1;
var loaiKD = "cho_duyet";
var vungBai = document.createElement("div");
document.getElementById("oDanhSachBai").appendChild(vungBai);

if (phien == null) {
    document.getElementById("oKhungDangBai").style.display = "none";
}

if (phien != null && phien.vaiTro == "2") {
    document.getElementById("oKhuKiemDuyet").style.display = "block";
    var nutLoc = document.getElementsByClassName("Nut_loc");
    for (var i = 0; i < nutLoc.length; i++) {
        nutLoc[i].onclick = function() {
            loaiKD = this.getAttribute("data-loai");
            hienKiemDuyet();
        };
    }
}

document.getElementById("oNutDangBai").onclick = function() {
    var tieuDe = document.getElementById("oTieuDeBai").value.trim();
    var noiDung = document.getElementById("oNoiDungBai").value.trim();
    if (tieuDe == "" || noiDung == "") {
        alert("Nhập tiêu đề và nội dung!");
        return;
    }
    var tt = "cho_duyet";
    if (phien.vaiTro == "2") {
        tt = "da_duyet";
    }
    var ds = layBai();
    var bai = {
        tacGia: phien.hoTen,
        tenDN: phien.tenDN,
        tieuDe: tieuDe,
        noiDung: noiDung,
        phamVi: document.getElementById("oPhamViBai").value,
        lienKet: document.getElementById("oLienKetBai").value.trim(),
        thich: "",
        binhLuan: "",
        trangThai: tt
    };
    ds.push(bai);
    luuBai(ds);
    document.getElementById("oTieuDeBai").value = "";
    document.getElementById("oNoiDungBai").value = "";
    document.getElementById("oLienKetBai").value = "";
    if (tt == "cho_duyet") {
        alert("Bài viết đã gửi, chờ duyệt!");
    }
    hienBai();
    hienKiemDuyet();
};

function moSua(vt) {
    vtSua = vt;
    hienBai();
}

function huySua() {
    vtSua = -1;
    hienBai();
}

function luuSua() {
    var tieuDe = document.getElementById("suaTD").value.trim();
    var noiDung = document.getElementById("suaND").value.trim();
    if (tieuDe == "" || noiDung == "") {
        alert("Nhập tiêu đề và nội dung!");
        return;
    }
    var ds = layBai();
    ds[vtSua].tieuDe = tieuDe;
    ds[vtSua].noiDung = noiDung;
    ds[vtSua].lienKet = document.getElementById("suaLK").value.trim();
    ds[vtSua].phamVi = document.getElementById("suaPV").value;
    luuBai(ds);
    vtSua = -1;
    hienBai();
    hienKiemDuyet();
}

function xoaBai(vt) {
    var ds = layBai();
    var dsMoi = [];
    for (var i = 0; i < ds.length; i++) {
        if (i != vt) {
            dsMoi.push(ds[i]);
        }
    }
    vtSua = -1;
    luuBai(dsMoi);
    hienBai();
    hienKiemDuyet();
}

function bamThich(vt) {
    if (phien == null) {
        window.location = "../Dang_nhap/Dang_nhap.html";
        return;
    }
    var ds = layBai();
    var ten = "[" + phien.tenDN + "]";
    if (ds[vt].thich.includes(ten)) {
        ds[vt].thich = ds[vt].thich.replace(ten, "");
    } else {
        ds[vt].thich = ds[vt].thich + ten;
    }
    luuBai(ds);
    hienBai();
}

function guiBL(vt) {
    if (phien == null) {
        window.location = "../Dang_nhap/Dang_nhap.html";
        return;
    }
    var nd = document.getElementById("bl_" + vt).value.trim();
    if (nd == "") {
        alert("Nhập nội dung bình luận!");
        return;
    }
    var ds = layBai();
    var moi = phien.hoTen + ": " + nd;
    if (ds[vt].binhLuan == "") {
        ds[vt].binhLuan = moi;
    } else {
        ds[vt].binhLuan = ds[vt].binhLuan + ";;" + moi;
    }
    luuBai(ds);
    hienBai();
}

function duyetBai(vt) {
    var ds = layBai();
    ds[vt].trangThai = "da_duyet";
    luuBai(ds);
    hienBai();
    hienKiemDuyet();
}

function hienKiemDuyet() {
    if (phien == null || phien.vaiTro != "2") {
        return;
    }
    var ds = layBai();
    var vungKD = document.getElementById("oNoiDungKiemDuyet");
    var kq = "";

    if (loaiKD == "cho_duyet") {
        for (var i = ds.length - 1; i >= 0; i--) {
            if (ds[i].trangThai == "cho_duyet") {
                kq = kq +
                    '<div style="border:1px solid #b5cbd9; border-radius:5px; padding:10px; margin-bottom:10px; background:#fafcff;">' +
                    '<p><b>' + ds[i].tieuDe + '</b> - ' + ds[i].tacGia + '</p>' +
                    '<p>' + ds[i].noiDung + '</p>' +
                    '<button type="button" onclick="duyetBai(' + i + ')">Duyệt</button> ' +
                    '<button type="button" onclick="xoaBai(' + i + ')">Xóa</button>' +
                    '</div>';
            }
        }
        if (kq == "") {
            kq = '<p class="Bao_rong">Không có bài chờ duyệt.</p>';
        }
    } else if (loaiKD == "thong_ke") {
        var tong = ds.length;
        var daDuyet = 0;
        var choDuyet = 0;
        for (var i = 0; i < ds.length; i++) {
            if (ds[i].trangThai == "da_duyet") {
                daDuyet = daDuyet + 1;
            } else {
                choDuyet = choDuyet + 1;
            }
        }
        kq = '<div style="border:1px solid #b5cbd9; border-radius:5px; padding:10px; background:#fafcff;">' +
             '<p>Tổng bài viết: ' + tong + '</p>' +
             '<p>Đã duyệt: ' + daDuyet + '</p>' +
             '<p>Chờ duyệt: ' + choDuyet + '</p>' +
             '</div>';
    }

    vungKD.innerHTML = kq;
}

function hienBai() {
    var ds = layBai();
    var tu = oTim.value.trim().toLowerCase();
    var noiDungHien = "";

    for (var i = ds.length - 1; i >= 0; i--) {
        var bai = ds[i];
        if (bai.trangThai != "da_duyet") {
            continue;
        }
        if (phien == null && bai.phamVi != "Public") {
            continue;
        }
        if (phien != null && bai.phamVi == "Only Me" && bai.tenDN != phien.tenDN) {
            continue;
        }
        if (tu != "" && bai.tieuDe.toLowerCase().includes(tu) == false && bai.noiDung.toLowerCase().includes(tu) == false) {
            continue;
        }

        if (i == vtSua) {
            noiDungHien = noiDungHien +
                '<div style="border:1px solid #b5cbd9; border-radius:5px; padding:10px; margin-bottom:10px; background:#f4f8fc;">' +
                '<input type="text" id="suaTD" style="width:100%; margin-bottom:6px;">' +
                '<textarea id="suaND" style="margin-bottom:6px;"></textarea>' +
                '<input type="text" id="suaLK" placeholder="Liên kết" style="width:100%; margin-bottom:6px;">' +
                '<select id="suaPV" style="margin-right:6px;">' +
                '<option value="Public">Công khai</option>' +
                '<option value="Friends">Bạn bè</option>' +
                '<option value="Only Me">Chỉ mình tôi</option>' +
                '</select>' +
                '<button type="button" onclick="luuSua()">Lưu</button>' +
                '<button type="button" onclick="huySua()">Hủy</button>' +
                '</div>';
            continue;
        }

        var nutSuaXoa = "";
        if (phien != null && phien.tenDN == bai.tenDN) {
            nutSuaXoa = '<button type="button" onclick="moSua(' + i + ')">Sửa</button>';
        }
        if (phien != null && (phien.tenDN == bai.tenDN || phien.vaiTro == "2")) {
            nutSuaXoa = nutSuaXoa + '<button type="button" onclick="xoaBai(' + i + ')">Xóa</button>';
        }

        var chuoiBL = "";
        if (bai.binhLuan != "") {
            var mangBL = bai.binhLuan.split(";;");
            for (var j = 0; j < mangBL.length; j++) {
                chuoiBL = chuoiBL + "<p>- " + mangBL[j] + "</p>";
            }
        }

        var oBL = "";
        if (phien != null) {
            oBL = '<input type="text" id="bl_' + i + '" placeholder="Bình luận...">' +
                  '<button type="button" onclick="guiBL(' + i + ')">Gửi</button>';
        }

        var theLienKet = "";
        if (bai.lienKet != "") {
            theLienKet = '<p><a href="' + bai.lienKet + '" target="_blank">' + bai.lienKet + '</a></p>';
        }

        noiDungHien = noiDungHien +
            '<div style="border:1px solid #b5cbd9; border-radius:5px; padding:10px; margin-bottom:10px; background:#fafcff;">' +
            '<h4 style="font-size:20px;">Tiêu đề: ' + bai.tieuDe + '</h4>' +
            '<p style="font-size:10px;"><b>' + bai.tacGia + '</b> (' + bai.phamVi + ')</p>' +
            '<p style="font-size:15px;"><b>Nội dung: </b>' + bai.noiDung + '</p>' +
            theLienKet +
            '<div>' +
            '<button type="button" onclick="bamThich(' + i + ')">Thích (' + (bai.thich.split("[").length - 1) + ')</button>' +
            nutSuaXoa +
            '</div>' +
            '<hr>' +
            '<div>' + chuoiBL + '</div>' +
            '<div>' + oBL + '</div>' +
            '</div>';
    }

    vungBai.innerHTML = noiDungHien;

    if (vtSua != -1 && document.getElementById("suaTD") != null) {
        var baiSua = ds[vtSua];
        document.getElementById("suaTD").value = baiSua.tieuDe;
        document.getElementById("suaND").value = baiSua.noiDung;
        document.getElementById("suaLK").value = baiSua.lienKet;
        document.getElementById("suaPV").value = baiSua.phamVi;
    }

    if (noiDungHien == "") {
        document.getElementById("oBaiRong").style.display = "block";
    } else {
        document.getElementById("oBaiRong").style.display = "none";
    }
}

oTim.onchange = hienBai;
hienBai();
hienKiemDuyet();