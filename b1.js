const arr = [1, 2, 3, 4, 5, 6];

// 1️ Tạo mảng mới chứa bình phương của từng phần tử
const squaredArr = arr.map((n) => n ** 2);
console.log("Bình phương:", squaredArr);
// 2️ Tạo mảng mới chứa các số chẵn trong mảng
const evenArr = arr.filter((n) => n % 2 === 0);
console.log("Số chẵn:", evenArr);
// 3️ Tạo mảng mới chứa các số bình phương nhưng chỉ lấy số lẻ
const oddSquaredArr = arr.map((n) => n ** 2).filter((n) => n % 2 !== 0);
console.log("Bình phương lẻ:", oddSquaredArr);
