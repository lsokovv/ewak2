while (true) {
    // Foydalanuvchidan ma'lumot olish
    let kiritilganMatn = prompt("Istalgan sonni kiriting (chiqib ketish uchun 'exit' deb yozing):");

    // Foydalanuvchi "bekor qilish" tugmasini bossa yoki "exit" deb yozsa, sikldan chiqib ketamiz
    if (kiritilganMatn === null || kiritilganMatn === "exit") {
        alert("Dastur to'xtatildi.");
        break;
    }

    // Kiritilgan matnni raqamga o'tkazish
    let son = +kiritilganMatn;

    // Tekshirish: Agar kiritilgan narsa bo'sh bo'lsa yoki raqam bo'lmasa
    if (kiritilganMatn === "" || isNaN(son)) {
        alert("Bu son emas, iltimos son kiriting!");
    } else {
        // Sonligini aniqlaganimizdan so'ng, toq yoki juftligini tekshiramiz
        if (son % 2 === 0) {
            alert(son + " - bu juft son.");
        } else {
            alert(son + " - bu toq son.");
        }
    }
}