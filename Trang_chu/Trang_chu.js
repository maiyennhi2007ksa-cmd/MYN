ganDangXuat();
var phien = layPhien();
if (phien != null) {
    document.querySelector(".Chu_chao_mung h2").innerText = "Chào mừng " + phien.hoTen;
}
var oTim = document.getElementById("oTimKiem");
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
        if (tu != "" && bai.tieuDe.toLowerCase().includes(tu) == false) {
            continue;
        }
        var theLienKet = "";
        if (bai.lienKet != "") {
            theLienKet = '<p><a href="' + bai.lienKet + '" target="_blank">' + bai.lienKet + '</a></p>';
        }
        noiDungHien = noiDungHien +
            '<div style="border:1px solid #b5cbd9; border-radius:8px; padding:12px 15px; margin-bottom:12px; background:#fafcff;">' +
            '<h4 style="margin:0 0 6px; font-size:17px; color:#154569;">' + bai.tieuDe + '</h4>' +
            '<p style="margin:0 0 8px; font-size:12px; color:#66849a;"><b>' + bai.tacGia + '</b> (' + bai.phamVi + ')</p>' +
            '<p style="margin:0 0 8px; font-size:14px; color:#154569;">' + bai.noiDung + '</p>' +
            theLienKet +
            '<p style="margin:8px 0 0; font-size:12px; color:#66849a; border-top:1px solid #e0ebf2; padding-top:8px;">Thích: ' + (bai.thich.split("[").length - 1) +
            ' | Bình luận: ' + demMuc(bai.binhLuan, ";;") + '</p>' +
            '</div>';
    }
    document.getElementById("oDanhSachBai").innerHTML = noiDungHien;
    if (noiDungHien == "") {
        document.getElementById("oBaiRong").style.display = "block";
    } else {
        document.getElementById("oBaiRong").style.display = "none";
    }
}
oTim.onchange = hienBai;
hienBai();