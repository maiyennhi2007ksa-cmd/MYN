<<<<<<< HEAD
let loiMoi = [
    { ten: "Lê Minh Anh", moTa: "Học cùng trường · 3 bạn chung", chu: "A" },
    { ten: "Phạm Quỳnh Chi", moTa: "Học cùng trường · 1 bạn chung", chu: "C" }
];
let banBe = [
    { ten: "Nguyễn Hoàng Nam", moTa: "● Đang hoạt động", chu: "N" },
    { ten: "Trần Thị Bích", moTa: "● Online", chu: "B" },
    { ten: "Lê Đức Minh", moTa: "○ Offline 2 giờ trước", chu: "M" },
    { ten: "Đỗ Thu Hà", moTa: "● Online", chu: "H" },
    { ten: "Vũ Minh", moTa: "○ Offline hôm qua", chu: "V" }
];
let goiY = [
    { ten: "Ngọc Anh", moTa: "Học cùng trường", chu: "A" },
    { ten: "Hoàng Thảo", moTa: "Học cùng trường", chu: "T" },
    { ten: "Vũ Minh", moTa: "Học cùng trường", chu: "V" },
    { ten: "Phương Linh", moTa: "Học cùng trường", chu: "L" }
];

const oTimNguoiDung = document.getElementById("tim-kiem-nguoi-dung");
let tabHienTai = "loi-moi";

function taoTheNguoi(nguoi, loai) {
    return `<article class="the-nguoi">
        <div class="anh-nguoi">${nguoi.chu}</div>
        <div class="thong-tin-nguoi"><h3>${nguoi.ten}</h3><p>${nguoi.moTa}</p></div>
        <div class="nhom-hanh-dong">
            ${loai === "loi-moi" ? `<button class="nut nut-chinh" data-chap-nhan="${nguoi.ten}">Chấp nhận</button><button class="nut" data-tu-choi="${nguoi.ten}">Từ chối</button>` : ""}
            ${loai === "goi-y" ? `<button class="nut nut-chinh" data-ket-ban="${nguoi.ten}">Kết bạn</button>` : ""}
            ${loai === "danh-sach" ? `<button class="nut" data-nhan-tin="${nguoi.ten}">Nhắn tin</button><button class="nut" data-chia-se="${nguoi.ten}">Chia sẻ tài liệu</button>` : ""}
        </div>
    </article>`;
}

function hienThiDanhSach() {
    const tuKhoa = oTimNguoiDung.value.toLowerCase();
    const loc = (mang) => mang.filter(nguoi => nguoi.ten.toLowerCase().includes(tuKhoa));
    document.getElementById("danh-sach-loi-moi").innerHTML = loc(loiMoi).map(nguoi => taoTheNguoi(nguoi, "loi-moi")).join("") || '<p class="khong-co">Không có lời mời phù hợp.</p>';
    document.getElementById("danh-sach-ban-be").innerHTML = loc(banBe).map(nguoi => taoTheNguoi(nguoi, "danh-sach")).join("") || '<p class="khong-co">Chưa tìm thấy bạn bè.</p>';
    document.getElementById("danh-sach-goi-y").innerHTML = loc(goiY).map(nguoi => taoTheNguoi(nguoi, "goi-y")).join("") || '<p class="khong-co">Không có gợi ý phù hợp.</p>';
    document.getElementById("dem-loi-moi").textContent = `(${loiMoi.length})`;
    document.getElementById("dem-ban-be").textContent = `(${banBe.length})`;
}

document.querySelector(".cac-tab").addEventListener("click", function(suKien) {
    const nutTab = suKien.target.closest("[data-tab]");
    if (!nutTab) return;
    tabHienTai = nutTab.dataset.tab;
    document.querySelectorAll(".tab").forEach(nut => nut.classList.toggle("dang-chon", nut === nutTab));
    document.querySelectorAll(".khu-vuc-tab").forEach(khuVuc => khuVuc.classList.add("an"));
    document.getElementById("noi-dung-" + tabHienTai).classList.remove("an");
});

oTimNguoiDung.addEventListener("input", hienThiDanhSach);

document.querySelectorAll(".khu-vuc-tab").forEach(khuVuc => {
    khuVuc.addEventListener("click", function(suKien) {
        const chapNhan = suKien.target.dataset.chapNhan;
        const tuChoi = suKien.target.dataset.tuChoi;
        const ketBan = suKien.target.dataset.ketBan;
        const nhanTin = suKien.target.dataset.nhanTin;
        const chiaSe = suKien.target.dataset.chiaSe;

        if (chapNhan) {
            const nguoi = loiMoi.find(item => item.ten === chapNhan);
            loiMoi = loiMoi.filter(item => item.ten !== chapNhan);
            banBe.push({ ...nguoi, moTa: "● Đang hoạt động" });
            hienThiDanhSach();
            alert("Đã chấp nhận lời mời kết bạn với " + chapNhan);
        }
        if (tuChoi) {
            loiMoi = loiMoi.filter(item => item.ten !== tuChoi);
            hienThiDanhSach();
        }
        if (ketBan) {
            const nguoi = goiY.find(item => item.ten === ketBan);
            goiY = goiY.filter(item => item.ten !== ketBan);
            banBe.push(nguoi);
            hienThiDanhSach();
            alert("Đã gửi lời mời kết bạn tới " + ketBan);
        }
        if (nhanTin) alert("Mở cuộc trò chuyện với " + nhanTin + " (minh họa).");
        if (chiaSe) alert("Chuyển tới mục tài liệu để chia sẻ với " + chiaSe + ".");
    });
});

hienThiDanhSach();
=======
let loiMoi = [
    { ten: "Lê Minh Anh", moTa: "Học cùng trường · 3 bạn chung", chu: "A" },
    { ten: "Phạm Quỳnh Chi", moTa: "Học cùng trường · 1 bạn chung", chu: "C" }
];
let banBe = [
    { ten: "Nguyễn Hoàng Nam", moTa: "● Đang hoạt động", chu: "N" },
    { ten: "Trần Thị Bích", moTa: "● Online", chu: "B" },
    { ten: "Lê Đức Minh", moTa: "○ Offline 2 giờ trước", chu: "M" },
    { ten: "Đỗ Thu Hà", moTa: "● Online", chu: "H" },
    { ten: "Vũ Minh", moTa: "○ Offline hôm qua", chu: "V" }
];
let goiY = [
    { ten: "Ngọc Anh", moTa: "Học cùng trường", chu: "A" },
    { ten: "Hoàng Thảo", moTa: "Học cùng trường", chu: "T" },
    { ten: "Vũ Minh", moTa: "Học cùng trường", chu: "V" },
    { ten: "Phương Linh", moTa: "Học cùng trường", chu: "L" }
];

const oTimNguoiDung = document.getElementById("tim-kiem-nguoi-dung");
let tabHienTai = "loi-moi";

function taoTheNguoi(nguoi, loai) {
    return `<article class="the-nguoi">
        <div class="anh-nguoi">${nguoi.chu}</div>
        <div class="thong-tin-nguoi"><h3>${nguoi.ten}</h3><p>${nguoi.moTa}</p></div>
        <div class="nhom-hanh-dong">
            ${loai === "loi-moi" ? `<button class="nut nut-chinh" data-chap-nhan="${nguoi.ten}">Chấp nhận</button><button class="nut" data-tu-choi="${nguoi.ten}">Từ chối</button>` : ""}
            ${loai === "goi-y" ? `<button class="nut nut-chinh" data-ket-ban="${nguoi.ten}">Kết bạn</button>` : ""}
            ${loai === "danh-sach" ? `<button class="nut" data-nhan-tin="${nguoi.ten}">Nhắn tin</button><button class="nut" data-chia-se="${nguoi.ten}">Chia sẻ tài liệu</button>` : ""}
        </div>
    </article>`;
}

function hienThiDanhSach() {
    const tuKhoa = oTimNguoiDung.value.toLowerCase();
    const loc = (mang) => mang.filter(nguoi => nguoi.ten.toLowerCase().includes(tuKhoa));
    document.getElementById("danh-sach-loi-moi").innerHTML = loc(loiMoi).map(nguoi => taoTheNguoi(nguoi, "loi-moi")).join("") || '<p class="khong-co">Không có lời mời phù hợp.</p>';
    document.getElementById("danh-sach-ban-be").innerHTML = loc(banBe).map(nguoi => taoTheNguoi(nguoi, "danh-sach")).join("") || '<p class="khong-co">Chưa tìm thấy bạn bè.</p>';
    document.getElementById("danh-sach-goi-y").innerHTML = loc(goiY).map(nguoi => taoTheNguoi(nguoi, "goi-y")).join("") || '<p class="khong-co">Không có gợi ý phù hợp.</p>';
    document.getElementById("dem-loi-moi").textContent = `(${loiMoi.length})`;
    document.getElementById("dem-ban-be").textContent = `(${banBe.length})`;
}

document.querySelector(".cac-tab").addEventListener("click", function(suKien) {
    const nutTab = suKien.target.closest("[data-tab]");
    if (!nutTab) return;
    tabHienTai = nutTab.dataset.tab;
    document.querySelectorAll(".tab").forEach(nut => nut.classList.toggle("dang-chon", nut === nutTab));
    document.querySelectorAll(".khu-vuc-tab").forEach(khuVuc => khuVuc.classList.add("an"));
    document.getElementById("noi-dung-" + tabHienTai).classList.remove("an");
});

oTimNguoiDung.addEventListener("input", hienThiDanhSach);

document.querySelectorAll(".khu-vuc-tab").forEach(khuVuc => {
    khuVuc.addEventListener("click", function(suKien) {
        const chapNhan = suKien.target.dataset.chapNhan;
        const tuChoi = suKien.target.dataset.tuChoi;
        const ketBan = suKien.target.dataset.ketBan;
        const nhanTin = suKien.target.dataset.nhanTin;
        const chiaSe = suKien.target.dataset.chiaSe;

        if (chapNhan) {
            const nguoi = loiMoi.find(item => item.ten === chapNhan);
            loiMoi = loiMoi.filter(item => item.ten !== chapNhan);
            banBe.push({ ...nguoi, moTa: "● Đang hoạt động" });
            hienThiDanhSach();
            alert("Đã chấp nhận lời mời kết bạn với " + chapNhan);
        }
        if (tuChoi) {
            loiMoi = loiMoi.filter(item => item.ten !== tuChoi);
            hienThiDanhSach();
        }
        if (ketBan) {
            const nguoi = goiY.find(item => item.ten === ketBan);
            goiY = goiY.filter(item => item.ten !== ketBan);
            banBe.push(nguoi);
            hienThiDanhSach();
            alert("Đã gửi lời mời kết bạn tới " + ketBan);
        }
        if (nhanTin) alert("Mở cuộc trò chuyện với " + nhanTin + " (minh họa).");
        if (chiaSe) alert("Chuyển tới mục tài liệu để chia sẻ với " + chiaSe + ".");
    });
});

hienThiDanhSach();
>>>>>>> 4976eb3af4722256891577c16762c84b1072e894
