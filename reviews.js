let inp = document.getElementById("inp");
let textarea = document.getElementById("textarea");
let cont = document.querySelector(".cont-senten");
let rating = document.querySelector(".rating");
let stars = document.querySelectorAll(".stars i");

let datapro = JSON.parse(localStorage.getItem("wast")) || [];
let num = 0;

// عرض الريفيوهات
function show() {
    let table = "";

    datapro.forEach(item => {
        let starsHTML = "";

        for (let i = 0; i < item.star; i++) {
            starsHTML += `<i class="fa-solid fa-star" style="color: gold;"></i>`;
        }

        table += `
        <div class="review">
            <h3>${item.input}</h3>
            <div class="star">${starsHTML}</div>
            <p>${item.textarea}</p>
        </div>`;
    });

    cont.innerHTML = table;
}

// إظهار التقييم
window.re = function () {
    rating.style.opacity = "1";
    rating.style.zIndex = "100000";
}

// إرسال التقييم
function read() {

    if (inp.value.trim() === "" || textarea.value.trim() === "") {
        alert("نحتاج منك أن تملأ جميع الحقول");
        return;
    }

    if (num === 0) {
        alert("اختر عدد النجوم أولاً");
        return;
    }

    if (textarea.value.length < 20) {
        alert("أكتب ما لايقل عن 20 حرف");
        return;
    }

    if (inp.value.length > 30) {
        alert("أكتب ما لايزيد عن 30 حرف");
        return;
    }

    let newpro = {
        input: inp.value,
        textarea: textarea.value,
        star: num
    };

    datapro.push(newpro);
    localStorage.setItem("wast", JSON.stringify(datapro));

    inp.value = "";
    textarea.value = "";
    num = 0;

    stars.forEach(star => {
        star.style.color = "gray";
    });

    rating.style.opacity = "0";
    rating.style.zIndex = "-10";

    show(); // 🔥 تحديث مباشر بدون reload
}

// اختيار النجوم
stars.forEach((el, index) => {
    el.addEventListener("click", () => {
        num = index + 1;

        stars.forEach((star, i) => {
            star.style.color = i < num ? "gold" : "gray";
        });
    });
});

// تشغيل أول عرض
document.addEventListener("DOMContentLoaded", show);