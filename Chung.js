function doc(tenKhoa) {
    if (typeof(localStorage[tenKhoa]) == "undefined") {
        return "";
    } else {
        return localStorage[tenKhoa];
    }
}
function luu(tenKhoa, giaTri) {
    if (typeof(Storage) != "undefined") {
        localStorage.setItem(tenKhoa, giaTri);
    }
}
if (doc("dsNguoiDung") == "") {
    luu("dsNguoiDung", "Quản trị|admin|123456|2");
}
function layNguoiDung() {
    var ds = [];
    var chuoi = doc("dsNguoiDung");
    if (chuoi == "") return ds;
    var dong = chuoi.split("###");
    for (var i = 0; i < dong.length; i++) {
        var cot = dong[i].split("|");
        var nguoi = {
            hoTen: cot[0],
            tenDN: cot[1],
            matKhau: cot[2],
            vaiTro: cot[3]
        };
        ds.push(nguoi);
    }
    return ds;
}
function luuNguoiDung(ds) {
    var chuoi = "";
    for (var i = 0; i < ds.length; i++) {
        var dong = ds[i].hoTen + "|" + ds[i].tenDN + "|" + ds[i].matKhau + "|" + ds[i].vaiTro;
        if (i == 0) {
            chuoi = dong;
        } else {
            chuoi = chuoi + "###" + dong;
        }
    }
    luu("dsNguoiDung", chuoi);
}
function layPhien() {
    var chuoi = doc("phienDangNhap");
    if (chuoi == "") return null;
    var cot = chuoi.split("|");
    var phien = {
        hoTen: cot[0],
        tenDN: cot[1],
        vaiTro: cot[2]
    };
    return phien;
}
function luuPhien(nd) {
    var chuoi = nd.hoTen + "|" + nd.tenDN + "|" + nd.vaiTro;
    luu("phienDangNhap", chuoi);
}
function ganDangXuat() {
    var nut = document.getElementById("nutDangXuat");
    var chu = document.querySelector("#nutDangXuat span");
    if (layPhien() == null) {
        chu.innerText = "Đăng nhập";
    } else {
        chu.innerText = "Đăng xuất";
        nut.onclick = function() {
            localStorage.removeItem("phienDangNhap");
            window.location = "../Dang_nhap/Dang_nhap.html";
            return false;
        };
    }
}
function layBai() {
    var ds = [];
    var chuoi = doc("dsBaiViet");
    if (chuoi == "") return ds;
    var dong = chuoi.split("###");
    for (var i = 0; i < dong.length; i++) {
        var cot = dong[i].split("|");
        var tt = "da_duyet";
        if (cot.length > 8 && cot[8] != "") {
            tt = cot[8];
        }
        var bai = {
            tacGia: cot[0],
            tenDN: cot[1],
            tieuDe: cot[2],
            noiDung: cot[3],
            phamVi: cot[4],
            lienKet: cot[5],
            thich: cot[6],
            binhLuan: cot[7],
            trangThai: tt
        };
        ds.push(bai);
    }
    return ds;
}

function luuBai(ds) {
    var chuoi = "";
    for (var i = 0; i < ds.length; i++) {
        var bai = ds[i];
        var dong = bai.tacGia + "|" + bai.tenDN + "|" + bai.tieuDe + "|" +
                   bai.noiDung + "|" + bai.phamVi + "|" + bai.lienKet + "|" +
                   bai.thich + "|" + bai.binhLuan + "|" + bai.trangThai;
        if (i == 0) {
            chuoi = dong;
        } else {
            chuoi = chuoi + "###" + dong;
        }
    }
    luu("dsBaiViet", chuoi);
}
function demMuc(chuoi, dau) {
    if (chuoi == "") {
        return 0;
    } else {
        return chuoi.split(dau).length;
    }
}