let tongYeuCau = 0;
let thanhCong = 0;
let biTuChoi = 0;
let choXetDuyet = 0;

while (true) {

  let tiepTuc = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");

  if (tiepTuc === "không") {
    break;
  }

  if (tiepTuc !== "có") {
    alert("Vui lòng nhập 'có' hoặc 'không'");
    continue;
  }

  let tenBanDoc = prompt("Nhập tên bạn đọc:");
  let maSach = prompt("Nhập mã sách muốn đặt trước:");
  let tenSach = prompt("Nhập tên sách (tham khảo):");

  let soNgayCho = parseInt(prompt("Nhập số ngày dự kiến chờ (>=1):"));
  let uuTien = parseInt(prompt(
    "Nhập mức ưu tiên:\n1 - Sinh viên\n2 - Giảng viên/NCS\n3 - Đặc cách"
  ));

  tongYeuCau++;
  if (soNgayCho > 45) {

    console.log("❌ Từ chối: Thời gian chờ quá lâu (>45 ngày)");
    biTuChoi++;

  }
  else if (uuTien === 3) {

    console.log(" Đặt trước thành công - Ưu tiên đặc cách cao nhất");
    thanhCong++;

  }
  else if (uuTien === 2 && soNgayCho <= 30) {

    console.log(" Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
    thanhCong++;

  }
  else if (uuTien === 1 && soNgayCho <= 21) {

    console.log(" Đặt trước thành công");
    thanhCong++;

  }
  else {
    console.log(" Đặt trước tạm thời - Chờ xét duyệt thêm");
    choXetDuyet++;

  }
}
console.log("Tổng số yêu cầu đã xử lý:", tongYeuCau);
console.log("Số yêu cầu đặt trước thành công:", thanhCong);
console.log("Số yêu cầu bị từ chối:", biTuChoi);
console.log("Số yêu cầu chờ xét duyệt:", choXetDuyet);