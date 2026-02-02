let tongSach = 0;
let sachMat = 0;
let sachHet = 0;
let sachTonNhieu = 0;
let sachTonBinhThuong = 0;

while (true) {
  let tiepTuc = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

  if (tiepTuc === "không") {
    break;
  }

  if (tiepTuc !== "có") {
    alert("Vui lòng nhập 'có' hoặc 'không'");
    continue;
  }
  let maSach = "";
  while (maSach === "") {
    maSach = prompt("Nhập mã sách (không được để trống):");
  }

  let tenSach = prompt("Nhập tên sách:");

  let soLuong = parseInt(prompt("Nhập số lượng thực tế (>=0):"));

  let tinhTrang = parseInt(prompt(
    "Nhập tình trạng sách:\n1 - Bình thường\n2 - Mất"
  ));
  if (tinhTrang === 2) {

    console.log(" Sách mất");
    sachMat++;

  }
  else if (tinhTrang === 1 && soLuong === 0) {

    console.log(" Sách hết hàng");
    sachHet++;

  }
  else if (tinhTrang === 1 && soLuong >= 10) {
    console.log(" Sách tồn kho nhiều");
    sachTonNhieu++;

  }
  else if (tinhTrang === 1 && soLuong >= 1 && soLuong <= 9) {
    console.log("Sách tồn kho bình thường");
    sachTonBinhThuong++;

  }
  tongSach++;
}
console.log("Tổng số sách đã kiểm kê:", tongSach);
console.log("Số sách mất:", sachMat);
console.log("Số sách hết hàng:", sachHet);