let tongPhanHoi = 0;

let khieuNaiNghiemTrong = 0;
let khieuNaiTrungBinh = 0;
let khieuNaiNhe = 0;

let deXuat = 0;
let phanHoiTichCuc = 0;

while (true) {

  let tiepTuc = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");

  if (tiepTuc === "không") {
    break;
  }

  if (tiepTuc !== "có") {
    alert("Vui lòng nhập 'có' hoặc 'không'");
    continue;
  }
  let tenBanDoc = "";
  while (tenBanDoc === "") {
    tenBanDoc = prompt("Nhập tên bạn đọc (không được để trống):");
  }

  let maThe = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");

  let loai = parseInt(prompt(
    "Nhập loại phản hồi:\n1 - Khiếu nại\n2 - Đề xuất cải thiện\n3 - Phản hồi tích cực"
  ));

  let mucDo = 0;
  if (loai === 1) {
    mucDo = parseInt(prompt(
      "Nhập mức độ nghiêm trọng:\n1 - Nhẹ\n2 - Trung bình\n3 - Nghiêm trọng"
    ));
  }

  let noiDung = prompt("Nhập nội dung ngắn gọn:");

  tongPhanHoi++;
  if (loai === 1 && mucDo === 3) {

    console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
    khieuNaiNghiemTrong++;

  }
  else if (loai === 1 && mucDo === 2) {
    console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
    khieuNaiTrungBinh++;
  }
  else if (loai === 1 && mucDo === 1) {
    console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
    khieuNaiNhe++;
  }
  else if (loai === 2) {
    console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
    deXuat++;

  }
  else if (loai === 3) {
    console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
    phanHoiTichCuc++;

  }
}
console.log("Tổng số phản hồi/khiếu nại:", tongPhanHoi);
console.log("Khiếu nại nghiêm trọng:", khieuNaiNghiemTrong);
console.log("Khiếu nại trung bình:", khieuNaiTrungBinh);
console.log("Khiếu nại nhẹ:", khieuNaiNhe);
console.log("Số đề xuất cải thiện:", deXuat);
console.log("Số phản hồi tích cực:", phanHoiTichCuc);