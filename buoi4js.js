//Bài 1:
  let so = Number(prompt("Nhập vào một số nguyên"));
  if (so > 0) {
    console.log(so + ":là số dương");
  } else if (so < 0) {
    console.log(so + ":Là số âm");
  } else {
    console.log(so + ":Là số không");
  }
  console.log("");

//Bài 2:
  let age = Number(prompt("Nhập vào số tuổi"));
  if (age < 18 && age > 0){
  console.log(age + ":Trẻ em");
  }else if (age <= 30 && age > 0){
  console.log(age + ":Thanh niên");
  }else if (age <= 50 && age > 0){
  console.log(age + ":Trung niên");
  }else{
  console.log(age + ":Cao niên");
  }
  console.log("");

//Bài 3:
  let year = Number(prompt("Nhập vào năm:"));
  if (( year > 0 && (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0)) {
    console.log(year + ":Là năm nhuận");
  }else{
    console.log(year + ":Là năm không nhuận");
  }
  console.log("");

//   Bài 4:
  let a = Number(prompt("Nhập vào một số a:"));
  let b = Number(prompt("Nhập vào một số b:"));
  let toantu =prompt("Nhập vào toán tử");
  let result;
  switch (toantu) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      if (b === 0) {
        result = "Lỗi: Không thể chia cho 0";
      } else {
        result = a / b;
      }
      break;
    default:
      result = "Toán tử không hợp lệ";
  }
  console.log("Kết quả phép tính là:" + result);
  console.log("");

//Bài 5:
let diem = prompt("Nhập điểm số:");
if (diem >= 90) {
    console.log(diem + ":Giỏi");
} else if (diem >= 70){
    console.log(diem + ":Khá");
} else if (diem >= 50) {
    console.log(diem + "+Trung bình");
}else {
    console.log(diem + ":Yếu");
}
console.log("");

//Bài 6:
let num = Number(prompt("Nhập số nguyên bất kì:"));
let kq = (num % 2 === 0 )?console.log(num + ":Là số chẵn") : console.log(num + ":Là số lẻ");
console.log("");

//Bài 7:
let tinhtrang = prompt("Nhập tình trạng mưa hay không mưa:");
let nhietdo = prompt("Nhập nhiệt độ:");
let kq1 = (tinhtrang === "không mưa" && nhietdo > 25)?console.log("Đi chơi") : (tinhtrang === "mưa" && nhietdo <= 25)?console.log("Ở nhà") : console.log("Không hợp lệ");
console.log("");

//Bài 8:
let ngay = prompt("Nhập ngày trong tuần theo số từ 1-6");
switch (ngay) {
    case 1: console.log("Thứ Hi");
    case 2: console.log("Thứ Ba");
    case 3: console.log("Thứ Tư");
    case 4: console.log("Thứ Năm");
    case 5: console.log("Thứ Sáu");
    case 6:
    case 7:
      console.log("Nghỉ ngơi");
    default:
      console.log("Không hợp lệ");
  }
console.log("");

//Bài 9:
let tuoi = Number(prompt("Nhập tuổi:"));
let vaitro = prompt("Nhập vai trò(user/admin/guest)");
if (vaitro === "admin") {
    console.log("Được truy cập");
  } else {
    if(vaitro === "user") {
      if (tuoi >= 18) {
        console.log("Được truy cập");
      } else {
        console.log("Không được truy cập");
      }
    } else if (vaitro === "guest") {
      console.log("Không được truy cập");
    } else {
      console.log("Vai trò không hợp lệ");
    }
  }
console.log("");

  //Bài 10:
  let loai = prompt("Nhập đơn vị nhiệt độ (celsius hoặc fahrenheit)");
  let tem = prompt("Nhập nhiệt độ (vd:-272):");
  switch (loai) {
    case "celsius":
      if (tem > -273) { 
        console.log((tem * 9 / 5 + 32) + " Fahrenheit");
      } else {
        console.log("Giá trị Celsius không hợp lệ (phải > -273)");
      }
      break;
    case "fahrenheit":
      if (tem > -459) {
        console.log(((tem - 32) * 5 / 9) + " Celsius");
      } else {
        console.log("Giá trị Fahrenheit không hợp lệ (phải > -459)");
      }
      break;
    default:
      console.log("Đơn vị không hợp lệ, hãy nhập 'celsius' hoặc 'fahrenheit'");
  }