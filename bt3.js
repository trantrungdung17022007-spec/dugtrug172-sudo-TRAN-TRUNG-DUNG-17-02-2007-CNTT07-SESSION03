let thanhCong = 0;
let thatBai = 0;
while (true) {
  let tiepTuc = prompt("Có yêu cầu gia hạn mới không? (có/không)");

  if (tiepTuc === "không") {
    break;
  }

  if (tiepTuc !== "có") {
    alert("Vui lòng nhập 'có' hoặc 'không'");
    continue;
  }

  let tenBanDoc = prompt("Nhập tên bạn đọc:");
  let tenSach = prompt("Nhập tên sách:");
  let soNgayDaMuon = parseInt(prompt("Nhập số ngày đã mượn hiện tại (>=1):"));
  let soNgayGiaHan = parseInt(prompt("Nhập số ngày muốn gia hạn thêm (>=1):"));
  let tongNgay = soNgayDaMuon + soNgayGiaHan;
  if (tongNgay > 60) {

    console.log(" Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
    thatBai++;

  } 
  else if (soNgayDaMuon > 45) {

    console.log(" Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
    thatBai++;

  } 
  else {

    console.log(" Gia hạn thành công");
    thanhCong++;

  }
}

console.log("Số lần gia hạn thành công:", thanhCong);
console.log("Số lần gia hạn không thành công:", thatBai);