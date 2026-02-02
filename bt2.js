let soLuotTra = (prompt("Hôm nay có bao nhiêu lượt trả sách?"));
let tongLuot = 0;
let traMuon=0;
for (let i = 1; i <= soLuotTra; i++) {
  console.log(`--- Lượt mượn thứ ${i} ---`);
  let tenNguoiTra = prompt("Nhập tên người mượn:");
  let tenSach = prompt("Nhập tên sách:");
  let soNgayTra = (prompt("Nhập số ngày mượn (1 - 30):"));

  if (soNgayTra <+ 14) {
    console.log(" Trả đúng hạn");
  } else if(soNgayTra<21) {
    console.log("Trả muộn nhẹ" + "Phạt nhắc nhở");
    traMuon++;
  }else{
    console.log("Quá hạn nghiêm trọng" + "Cần ghi biên bản phạt");
    traMuon++;
  }

  tongLuot++;
}
console.log("Tổng số lượt trả hôm nay là:", tongLuot);
console.log("Tổng số lượt trả muộn hôm nay là:", traMuon);

