// Boolean1. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni musbat".

// let A = +prompt("A soni uchun qiymat kiriting:"); // A son uchun qiymat kiritiladi

// if (A > 0) {
//   console.log("Qiymat rost");  // A qiymat musbat bo'lsa rost chiqadi
// } else {
//   console.log("Qiymat yolg'on"); //  A qiyamt manfiy va 0 bo'lsa yo'lg'on chiqadi
// }

// >=======================================================================================

// Boolean2. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni toq son".

// let A = +prompt("A soni uchun qiymat kiriting:"); // A son uchun qiymat kiritiladi

// if (A % 2 !== 0) {
//   console.log("Qiymat rost"); // A qiymat toq son  bo'lsa rost chiqadi
// } else {
//   console.log("Qiymat yolg'on"); //  A qiyamt  juft  bo'lsa yo'lg'on chiqadi
// }

// >=======================================================================================

// Boolean3. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A>2 va B <=3".

// let A = +prompt("A sonini kiriting: ");
// let B = +prompt("B sonini kiriting: ");

// if (A > 2 && B <= 3) {
//   console.log("Rost");
// } else {
//   console.log("Yolg'on");
// }

// >===========================================================================================

// Boolean4. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A <= B <= C"

// let A = +prompt("A sonini kiriting: "); // Birnchi qiymat
// let B = +prompt("B sonini kiriting: "); // Ikkinchi  qiymat
// let C = +prompt("C sonini kiriting: ");  // Uchinch iqiymat

// if (A <= B && B <= C) {
//   console.log("Rost"); // Agar bu yerda A son B sonidan kichkina  B son esa C sonida kichkina bo'lsa rost chiqadi
// } else {
//   console.log("Yolg'on"); Agar bu yerda A son B sonidan katta  B son esa C sonida katta bo'lsa yolg'on  chiqadi
// }

// >====================================================================================================================

// Boolean5. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarining har ikkalasi ham yoki toq son yoki juft son".

// let A = +prompt("A sonini kiriting: "); // A uchun qiymat kirtiadi
// let B = +prompt("B sonini kiriting: "); // B uchun qiymat kiritladi

// if ((A % 2 === 0 && B % 2 === 0) || (A % 2 !== 0 && B % 2 !== 0)) { // Bu yerda birinchi tomon juft tomon uchun ikkinchi tomon toq son uchun
//   console.log("Rost");  //  Agar birnchi son blan ikki nchi son toq yoki juft chiqsa rost
// } else {
//   console.log("Yolg'on"); // Yoki Birinchi son toq va ikkinchi son just chiqsa yolg'on natija chiqadi
// }

// >=========================================================================================================

// Boolean6. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlarning hech bo'lmaganda bittasi musbat".

// let A = +prompt("A sonini kiriting: "); // Birnchi qiymat
// let B = +prompt("B sonini kiriting: "); // Ikkinchi  qiymat
// let C = +prompt("C sonini kiriting: "); // Uchinch iqiymat

// if (
//   (A > 0 && B <= 0 && C <= 0) || // Bu yerda uchta qiymat uchun 3 ta holtada  1 da Faqat A musbt bo'lganda 2 Faqtat B musbat bo'lganda 3 Faqt C musbat bo'lganda
//   (A <= 0 && B > 0 && C <= 0) ||
//   (A <= 0 && B <= 0 && C > 0)
// ) {
//   console.log("Rost");
// } else {
//   console.log("Yo'lg'on ");
// }

// ===============================================================================================================================================

// Boolean7. Uch xonali son berilgan. Jumlani rostlikka tekshiring: â€œUshbu sonning barcha raqamlari har xil".

// let N = +prompt("Uchxonali son kirting: "); //  son kiritladi

// y = Math.floor(N / 100); //  yuzlar xonasi

// o = Math.floor(N / 10) % 10; // 10 nalar xonasi

// b = N % 10; birlar xonasi

// if (y !== o && o !== b && y !== b) {
//   console.log("Rost");  // raqamlar takrorlanmasa rost
// } else {
//   console.log("Yolg'on");  //  bitta son ikk marta yoki uch marta takrorlansa yolg'on malumot chiqadi
// }

// >========================================================================================================================================

// Boolean8. Jumlani rostlikka tekshiring: "Berilgan uchta butun sonlarning hech bo'lmaganda 2 tasi bir biriga teng".

// let A = +prompt("Birinchi sonni kiriting: ");  //  1 son

// let B = +prompt("Ikkinchi sonni kriting: ");  // 2 son

// let C = +prompt("Uchinchi sonni kiriting: ");  // 3 son

// if (A == B || B == C || A == C) {   // Bunda kamida 2 tasi teng bo'lsa ros  bo'lmasa yo'g'on chiqadi
//   console.log("Rost");
// } else {
//   console.log("Yolg'on");
// }

// >============================================================================================================================================

// let x1 = +prompt("1-nuqta x1 (1-8): ");
// let y1 = +prompt("1-nuqta y1 (1-8): ");
// let x2 = +prompt("2-nuqta x2 (1-8): ");
// let y2 = +prompt("2-nuqta y2 (1-8): ");

// let ruhKabi = x1 === x2 || y1 === y2;

// let filKabi = Math.abs(x1 - x2) === Math.abs(y1 - y2);

// if (ruhKabi || filKabi) {
//   console.log("Rost: Farzin bu maydonga o'ta oladi");
// } else {
//   console.log("Yolg'on: Farzin bu maydonga o'ta olmaydi");
// }

// >==========================================================================================================

// Boolean10. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni juft son

// let A = +prompt("Ixtiyori son kiriting:");

// if (A % 2 == 0) {    Bunda  harqanday 2 bo'lingan son qoldiqsiz chiqasa just qoldqli chiqsa toq son bo'ladi
//   console.log("Qiymat juft son"); // Bunda just chiqsa rost toq chiqsa rost emas
// } else {
//   console.log("Qiymat toq son");
// }

// >======================================================================================================

// Boolean12. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring:
// "A >= 0 yoki B <-2"

// let A = +prompt("A ni qiymatni kiritng:");

// let B = +prompt("B ning qiymatni kiritng: ");

// if (A >= 0 || B < -2) {
//   console.log("Qiymat rost");  // Bitta qiymat rost bo'lsa ikkalsi ham ros ikkalsi yolg'on bo'lsa qiymat  rost emas
// } else {
//   console.log("Qiymat rost emas");
// }

// >======================================================================================================

// Boolean13. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "B soni A va C sonlari orasida yotadi".

// let A = +prompt("A sonini qiymatni kiritng: ");

// let B = +prompt("B sonini qiymatni kiritng: ");

// let C = +prompt("C sonini qiymatni kiritng: ");

// if (A > B && B > C) {   // B A va C orasida yotibdi
//   console.log("Qiymat rost");
// } else {
//   console.log("Qiymat rost emas");
// }

//  >==============================================================================================================

// Boolean14. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlari toq sonlar" .

// let A = +prompt("A ni qiymatni  kiriting:");

// let B = +prompt("B ni qiymatni  kiriting:");

// if (A % 2 != 0 && B % 2 != 0) {
//   console.log("A  va B qiymat toq son");   // A va B qyiamtlatlar toq son
// } else {
//   console.log("A va B toq sonlar emas");
// }

// >=========================================================================================================

// Boolean15. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarning hech bo'lmaganda bittasi toq son".

// let A = +prompt("A ni qiymatni  kiriting:");

// let B = +prompt("B ni qiymatni  kiriting:");

// if (A % 2 != 0 || B % 2 != 0) {
//   console.log("A  va B qiymat toq son");
// } else {
//   console.log("A va B toq sonlar emas");
// }

// >========================================================================================================================

// Boolean16. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarning faqat bittasi toq son"

// let A = +prompt("A ni qiymatni  kiriting:");

// let B = +prompt("B ni qiymatni  kiriting:");   // Faqt bitasi toq on bo'lsa rost  bo'lmasa rost emas

// if (A % 2 != 0 && B % 2 == 0) {
//   console.log("Rost");
// } else {
//   console.log("Rost emas");
// }

// >=========================================================================================================================

// Boolean17. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlarning har biri musbat".

// let A = +prompt("A ni qiymatni kiritng: ");

// let B = +prompt("B ni qiymatni kiritign: ");

// let C = +prompt("C ni qiymatni kiriting: ");  // Har bir son musbat rost bita  yoki 2 ta manfiy rost emas

// if (A > 0 && B > 0 && C > 0) {
//   console.log("Rost ");
// } else {
//   console.log("Rost emas");
// }

// >===============================================================================================================================

// Boolean8. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlaridan faqat bittasi musbat son".

// let A = +prompt("A ni qiymatni kiritng: ");

// let B = +prompt("B ni qiymatni kiritign: ");

// let C = +prompt("C ni qiymatni kiriting: ");  // Faqat bitta musbat bo'lsagina rost beradi

// if (
//   (A > 0 && B <= 0 && C <= 0) ||
//   (A <= 0 && B > 0 && C <= 0) ||
//   (A <= 0 && B <= 0 && C > 0)
// ) {
//   console.log("Rost ");
// } else {
//   console.log("Rost emas");
// }

// >===========================================================================================================

// Boolean19. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlardan faqat ikkitasi musbat son".

// let A = +prompt("A ni qiymatni kiritng: ");

// let B = +prompt("B ni qiymatni kiritign: ");

// let C = +prompt("C ni qiymatni kiriting: "); // Faqat ikkta  musbat bo'lsagina rost beradi

// if (
//   (A <= 0 && B > 0 && C > 0) ||
//   (A > 0 && B <= 0 && C > 0) ||
//   (A > 0 && B > 0 && C <= 0)
// ) {
//   console.log("Rost ");
// } else {
//   console.log("Rost emas");
// }

// >============================================================================================================================

// Boolean20. Musbat butun son berilgan. Jumlani rostlikka tekshiring: "Berilgan son ikki xonali juft son".

// let A = +prompt("Ixtiyoriy qiymat kiritng");

// if (A >= 10 && A <= 99 && A % 2 === 0) {
//   console.log("Rost: Bu ikki xonali juft son."); // Ikki xonali va jutf chiqsa rost bo'lmasa rost emas
// } else {
//   console.log("Rost emas.");
// }

// >==================================================================================================================================

// Boolean21. Musbat butun son berilgan. Jumlani rostlikka tekshiring: "Berilgan son uch xonali toq".

// let A = +prompt("Ixtiyoriy qiymat kiritng");

// if (A >= 100 && A <= 999 && A % 2 === 0) {
//   console.log("Rost: Bu ikki xonali juft son."); // Uch  xonali va jutf chiqsa rost bo'lmasa rost emas
// } else {
//   console.log("Rost emas.");
// }

// >============================================================================================================================

// Boolean22. Jumlani rostlikka tekshiring: "Berilgan uchta butun sonlarning hech bo'lmaganda bir jufti o'zaro qarama-qarshi".

// let A = +prompt("A ni qiymatni kiritng: ");

// let B = +prompt("B ni qiymatni kiritign: ");

// let C = +prompt("C ni qiymatni kiriting: ");

// if (A === -B || A === -C || B === -C) {
//   console.log("Rost");
// } else if (A > 0 && A <= 9 && B > 0 && B <= 9 && C > 0 && C <= 9) {
//   console.log("Rost");
// } else {
//   console.log("Rost emas");
// }

// >=====================================================================

// Boolean23. Uch xonali son berilgan. Jumlani rostlikka tekshiring: â€œUshbu sonning raqamlari ketama- ket o'suvchi bo'lib joylashgan".

// let A = +prompt("Ixtiyoriy son kiritng");

// let r1 = Math.floor(A / 100);
// let r2 = Math.floor((A / 10) % 10);
// let r3 = A % 10;

// if (r1 < r2 && r2 < r3) {
//   console.log("Rost: Raqamlar o'suvchi tartibda.");
// } else {
//   console.log("Rost emas.");
// }

// >==========================================================================

// Boolean24. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "Ushbu sonning raqamlari ketama- ket o'suvchi bo'lib joylashgan yoki kamayuvchi ketma-ketlikka ega".

// let A = +prompt("Ixtiyoriy son kiritng");

// let r1 = Math.floor(A / 100);
// let r2 = Math.floor((A / 10) % 10);
// let r3 = A % 10;

// if ((r1 < r2 && r2 < r3) || (r1 > r2 && r2 > r3)) {
//   console.log("Rost: Raqamlar o'suvchi yoki kamyauvchi tartibda.");
// } else {
//   console.log("Rost emas.");
// }

// >========================================================================================

// // // Boolean25. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "Ushbu sonni chapdan o'qiganda ham, o'ngdan o'qiganda ham bir xil".

// let A = +prompt("Ixtiyori son kiritng");

// let r1 = Math.floor(A / 100);
// let r3 = A % 10;

// if (r1 === r3) {
//   console.log("Rost: Bu son chap va o'ngdan o'qilsa ham bir xil.");
// } else if (A >= 100 && A <= 999) {
//   console.log("Son uch xionali bo'lsagina rost chiqsin");
// } else {
//   console.log("Rost emas.");
// }

// >==============================================================================

//  Vazifa  yakunlandi
