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
            '<div style="border:1px solid #b5cbd9; padding:10px; margin-bottom:10px; background:white;">' +
            '<h4>' + bai.tieuDe + '</h4>' +
            '<p><b>' + bai.tacGia + '</b> (' + bai.phamVi + ')</p>' +
            '<p>' + bai.noiDung + '</p>' +
            theLienKet +
            '<p>Thích: ' + (bai.thich.split("[").length - 1) +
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