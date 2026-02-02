let soLuotMuon = (prompt("Hôm nay có bao nhiêu lượt mượn sách?"));
let tongLuot = 0;
for (let i = 1; i <= soLuotMuon; i++) {
  console.log(`--- Lượt mượn thứ ${i} ---`);
  let tenNguoiMuon = prompt("Nhập tên người mượn:");
  let tenSach = prompt("Nhập tên sách:");
  let soNgayMuon = (prompt("Nhập số ngày mượn (1 - 30):"));

  if (soNgayMuon > 14) {
    console.log(" Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
  } else {
    console.log(" Mượn thành công");
  }

  tongLuot++;
}
console.log("Tổng số lượt mượn hôm nay là:", tongLuot);