/* Buat program untuk menghitung total belanja customer dengan ketentuan:
1. Apabila total belanja >= 200.000 dan memiliki member -> Akan mendapat diskon sebesar 5%
2. Apabila total belanja >= 200.000 dan tidak memiliki member -> Akan mendapat diskon sebesar 3%
3. Apabila total belanja < 200.000 (member/non-member) -> Tidak mendapatkan diskon

Example:
const TotalPrice = 210000
const isMember = true

Output:
Total Belanja   : Rp210.000
Diskon          : 5%
Potongan        : Rp10.500
Total Bayar     : Rp199.500
*/

const TotalPrice = 210000;
const isMember = true;
const minimumDisc = 200000;
const discMember = 0.05;
const discNonMember = 0.03;

let isDiskon;
if (TotalPrice >= minimumDisc && isMember == true) {
  isDiskon = discMember;
} else if (TotalPrice >= minimumDisc && isMember == false) {
  isDiskon = discNonMember;
} else {
  isDiskon = 0;
}
let isTotalPotongan = TotalPrice * isDiskon;

console.log("Total Belanja  : Rp" + TotalPrice.toLocaleString("id-ID"));
console.log("Total Diskon   : " + isDiskon * 100 + "%");
console.log("Total Potongan : Rp" + isTotalPotongan.toLocaleString("id-ID"));
console.log(
  "Total Bayar    : Rp" +
    (TotalPrice - isTotalPotongan).toLocaleString("id-ID"),
);
