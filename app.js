document.getElementById("bookingForm")?.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let packageType = document.getElementById("package").value;
let date = document.getElementById("date").value;

let message =
"مرحبا، أريد حجز إقامة لكلبي.%0A" +
"الاسم: " + name + "%0A" +
"البريد: " + email + "%0A" +
"الحزمة: " + packageType + "%0A" +
"التاريخ: " + date;

let phone = "962797365166";

let url = "https://wa.me/" + phone + "?text=" + message;

window.open(url, "_blank");

});