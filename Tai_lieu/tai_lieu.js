<<<<<<< HEAD
const danhSachTaiLieu = [
    { ten: "Tổng hợp công thức Toán", moTa: "Các công thức quan trọng trong chương trình học.", theLoai: "Toán học", dinhDang: "PDF", dungLuong: "2.5 MB", ngay: 6 },
    { ten: "Bài tập C++ cơ bản", moTa: "Bài tập từ dễ đến khó, có lời giải.", theLoai: "Lập trình", dinhDang: "DOCX", dungLuong: "1.2 MB", ngay: 5 },
    { ten: "Bảng tổng hợp Excel", moTa: "File tổng hợp kiến thức và bài tập.", theLoai: "Tin học", dinhDang: "XLSX", dungLuong: "1.8 MB", ngay: 4 },
    { ten: "Tài liệu KTUT", moTa: "Tài liệu ôn tập môn kỹ thuật.", theLoai: "Kỹ thuật", dinhDang: "PPTX", dungLuong: "3.4 MB", ngay: 3 },
    { ten: "Tài liệu Đại số", moTa: "Tóm tắt lý thuyết và bài tập.", theLoai: "Toán học", dinhDang: "PDF", dungLuong: "2.1 MB", ngay: 2 },
    { ten: "Đề thi giữa kỳ", moTa: "Đề thi giữa kỳ để tham khảo.", theLoai: "Lập trình", dinhDang: "DOCX", dungLuong: "1.6 MB", ngay: 1 }
];

const luoiTaiLieu = document.getElementById("luoi-tai-lieu");
const oTimKiem = document.getElementById("tim-kiem-tai-lieu");
const locTheLoai = document.getElementById("loc-the-loai");
const locDinhDang = document.getElementById("loc-dinh-dang");
const sapXep = document.getElementById("sap-xep-tai-lieu");
const danhSachDaLuu = JSON.parse(localStorage.getItem("taiLieuDaLuu") || "[]");

function hienThiTaiLieu() {
    let ketQua = danhSachTaiLieu.filter(function(taiLieu) {
        const dungTuKhoa = taiLieu.ten.toLowerCase().includes(oTimKiem.value.toLowerCase());
        const dungTheLoai = locTheLoai.value === "tat-ca" || taiLieu.theLoai === locTheLoai.value;
        const dungDinhDang = locDinhDang.value === "tat-ca" || taiLieu.dinhDang === locDinhDang.value;
        return dungTuKhoa && dungTheLoai && dungDinhDang;
    });

    if (sapXep.value === "ten") ketQua.sort((a, b) => a.ten.localeCompare(b.ten, "vi"));
    if (sapXep.value === "moi") ketQua.sort((a, b) => b.ngay - a.ngay);
    if (sapXep.value === "cu") ketQua.sort((a, b) => a.ngay - b.ngay);

    luoiTaiLieu.innerHTML = "";
    ketQua.forEach(function(taiLieu) {
        const daLuu = danhSachDaLuu.includes(taiLieu.ten);
        const the = document.createElement("article");
        the.className = "the-tai-lieu";
        the.innerHTML = `
            <div class="dau-the">
                <span class="bieu-tuong-file ${taiLieu.dinhDang.toLowerCase()}">${taiLieu.dinhDang}</span>
                <button class="nut-chia-se" title="Chia sẻ" data-chia-se="${taiLieu.ten}">⌯</button>
            </div>
            <h3>${taiLieu.ten}</h3>
            <p>${taiLieu.moTa}</p>
            <div class="thong-tin-file">◉ ${taiLieu.theLoai} &nbsp; · &nbsp; ${taiLieu.dungLuong}</div>
            <div class="nhom-nut">
                <button class="nut-phu" data-luu="${taiLieu.ten}">${daLuu ? "✓ Đã lưu" : "♧ Lưu"}</button>
                <button class="nut nut-chinh" data-mo="${taiLieu.ten}">Mở tài liệu</button>
            </div>`;
        luoiTaiLieu.appendChild(the);
    });
    document.getElementById("so-luong-tai-lieu").textContent = ketQua.length;
    document.getElementById("thong-bao-trong").classList.toggle("an", ketQua.length !== 0);
}

[oTimKiem, locTheLoai, locDinhDang, sapXep].forEach(function(o) {
    o.addEventListener("input", hienThiTaiLieu);
    o.addEventListener("change", hienThiTaiLieu);
});

luoiTaiLieu.addEventListener("click", function(suKien) {
    const tenLuu = suKien.target.dataset.luu;
    const tenMo = suKien.target.dataset.mo;
    const tenChiaSe = suKien.target.dataset.chiaSe;
    if (tenLuu) {
        const viTri = danhSachDaLuu.indexOf(tenLuu);
        if (viTri === -1) danhSachDaLuu.push(tenLuu);
        else danhSachDaLuu.splice(viTri, 1);
        localStorage.setItem("taiLieuDaLuu", JSON.stringify(danhSachDaLuu));
        hienThiTaiLieu();
    }
    if (tenMo) alert("Bạn đã chọn mở tài liệu: " + tenMo + "\\nĐây là dữ liệu minh họa, chưa gắn tệp thật.");
    if (tenChiaSe) alert("Đã sao chép tên tài liệu để chia sẻ: " + tenChiaSe);
});

document.getElementById("nut-hien-form").addEventListener("click", function() {
    document.getElementById("khung-them-tai-lieu").classList.toggle("an");
});

document.getElementById("form-tai-lieu").addEventListener("submit", function(suKien) {
    suKien.preventDefault();
    danhSachTaiLieu.unshift({
        ten: document.getElementById("ten-tai-lieu-moi").value,
        moTa: document.getElementById("mo-ta-tai-lieu-moi").value,
        theLoai: document.getElementById("the-loai-tai-lieu-moi").value,
        dinhDang: document.getElementById("dinh-dang-tai-lieu-moi").value,
        dungLuong: "Mới chia sẻ", ngay: Date.now()
    });
    this.reset();
    hienThiTaiLieu();
    alert("Chia sẻ tài liệu thành công!");
});

hienThiTaiLieu();
=======
const danhSachTaiLieu = [
    { ten: "Tổng hợp công thức Toán", moTa: "Các công thức quan trọng trong chương trình học.", theLoai: "Toán học", dinhDang: "PDF", dungLuong: "2.5 MB", ngay: 6 },
    { ten: "Bài tập C++ cơ bản", moTa: "Bài tập từ dễ đến khó, có lời giải.", theLoai: "Lập trình", dinhDang: "DOCX", dungLuong: "1.2 MB", ngay: 5 },
    { ten: "Bảng tổng hợp Excel", moTa: "File tổng hợp kiến thức và bài tập.", theLoai: "Tin học", dinhDang: "XLSX", dungLuong: "1.8 MB", ngay: 4 },
    { ten: "Tài liệu KTUT", moTa: "Tài liệu ôn tập môn kỹ thuật.", theLoai: "Kỹ thuật", dinhDang: "PPTX", dungLuong: "3.4 MB", ngay: 3 },
    { ten: "Tài liệu Đại số", moTa: "Tóm tắt lý thuyết và bài tập.", theLoai: "Toán học", dinhDang: "PDF", dungLuong: "2.1 MB", ngay: 2 },
    { ten: "Đề thi giữa kỳ", moTa: "Đề thi giữa kỳ để tham khảo.", theLoai: "Lập trình", dinhDang: "DOCX", dungLuong: "1.6 MB", ngay: 1 }
];

const luoiTaiLieu = document.getElementById("luoi-tai-lieu");
const oTimKiem = document.getElementById("tim-kiem-tai-lieu");
const locTheLoai = document.getElementById("loc-the-loai");
const locDinhDang = document.getElementById("loc-dinh-dang");
const sapXep = document.getElementById("sap-xep-tai-lieu");
const danhSachDaLuu = JSON.parse(localStorage.getItem("taiLieuDaLuu") || "[]");

function hienThiTaiLieu() {
    let ketQua = danhSachTaiLieu.filter(function(taiLieu) {
        const dungTuKhoa = taiLieu.ten.toLowerCase().includes(oTimKiem.value.toLowerCase());
        const dungTheLoai = locTheLoai.value === "tat-ca" || taiLieu.theLoai === locTheLoai.value;
        const dungDinhDang = locDinhDang.value === "tat-ca" || taiLieu.dinhDang === locDinhDang.value;
        return dungTuKhoa && dungTheLoai && dungDinhDang;
    });

    if (sapXep.value === "ten") ketQua.sort((a, b) => a.ten.localeCompare(b.ten, "vi"));
    if (sapXep.value === "moi") ketQua.sort((a, b) => b.ngay - a.ngay);
    if (sapXep.value === "cu") ketQua.sort((a, b) => a.ngay - b.ngay);

    luoiTaiLieu.innerHTML = "";
    ketQua.forEach(function(taiLieu) {
        const daLuu = danhSachDaLuu.includes(taiLieu.ten);
        const the = document.createElement("article");
        the.className = "the-tai-lieu";
        the.innerHTML = `
            <div class="dau-the">
                <span class="bieu-tuong-file ${taiLieu.dinhDang.toLowerCase()}">${taiLieu.dinhDang}</span>
                <button class="nut-chia-se" title="Chia sẻ" data-chia-se="${taiLieu.ten}">⌯</button>
            </div>
            <h3>${taiLieu.ten}</h3>
            <p>${taiLieu.moTa}</p>
            <div class="thong-tin-file">◉ ${taiLieu.theLoai} &nbsp; · &nbsp; ${taiLieu.dungLuong}</div>
            <div class="nhom-nut">
                <button class="nut-phu" data-luu="${taiLieu.ten}">${daLuu ? "✓ Đã lưu" : "♧ Lưu"}</button>
                <button class="nut nut-chinh" data-mo="${taiLieu.ten}">Mở tài liệu</button>
            </div>`;
        luoiTaiLieu.appendChild(the);
    });
    document.getElementById("so-luong-tai-lieu").textContent = ketQua.length;
    document.getElementById("thong-bao-trong").classList.toggle("an", ketQua.length !== 0);
}

[oTimKiem, locTheLoai, locDinhDang, sapXep].forEach(function(o) {
    o.addEventListener("input", hienThiTaiLieu);
    o.addEventListener("change", hienThiTaiLieu);
});

luoiTaiLieu.addEventListener("click", function(suKien) {
    const tenLuu = suKien.target.dataset.luu;
    const tenMo = suKien.target.dataset.mo;
    const tenChiaSe = suKien.target.dataset.chiaSe;
    if (tenLuu) {
        const viTri = danhSachDaLuu.indexOf(tenLuu);
        if (viTri === -1) danhSachDaLuu.push(tenLuu);
        else danhSachDaLuu.splice(viTri, 1);
        localStorage.setItem("taiLieuDaLuu", JSON.stringify(danhSachDaLuu));
        hienThiTaiLieu();
    }
    if (tenMo) alert("Bạn đã chọn mở tài liệu: " + tenMo + "\\nĐây là dữ liệu minh họa, chưa gắn tệp thật.");
    if (tenChiaSe) alert("Đã sao chép tên tài liệu để chia sẻ: " + tenChiaSe);
});

document.getElementById("nut-hien-form").addEventListener("click", function() {
    document.getElementById("khung-them-tai-lieu").classList.toggle("an");
});

document.getElementById("form-tai-lieu").addEventListener("submit", function(suKien) {
    suKien.preventDefault();
    danhSachTaiLieu.unshift({
        ten: document.getElementById("ten-tai-lieu-moi").value,
        moTa: document.getElementById("mo-ta-tai-lieu-moi").value,
        theLoai: document.getElementById("the-loai-tai-lieu-moi").value,
        dinhDang: document.getElementById("dinh-dang-tai-lieu-moi").value,
        dungLuong: "Mới chia sẻ", ngay: Date.now()
    });
    this.reset();
    hienThiTaiLieu();
    alert("Chia sẻ tài liệu thành công!");
});

hienThiTaiLieu();
>>>>>>> 4976eb3af4722256891577c16762c84b1072e894
