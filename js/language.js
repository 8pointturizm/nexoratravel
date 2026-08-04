const translations={

en:{

home:"Home",
hotels:"Hotels",
tours:"Tours",
transfers:"Transfers",
reservation:"Reservation",
contact:"Contact",

heroTitle:"Discover Türkiye With Nexora Travel",

heroText:"Luxury Hotels • VIP Transfers • Daily Tours • Holiday Packages • 24/7 Customer Support",

book:"Book Now",

services:"Our Services",

booking:"Find Your Perfect Hotel",
adults:"Adults",
children:"Children",
babies:"Babies",
fullname:"Full Name",
phone:"Phone Number",
email:"E-mail",
hotel:"Select Hotel",
checkin:"Check-in",
checkout:"Check-out",
requests:"Special Requests",
send:"Send Reservation via WhatsApp"
},

tr:{

home:"Anasayfa",
hotels:"Oteller",
tours:"Turlar",
transfers:"Transferler",
reservation:"Rezervasyon",
contact:"İletişim",

heroTitle:"Nexora Travel ile Türkiye'yi Keşfedin",

heroText:"Lüks Oteller • VIP Transfer • Günlük Turlar • Tatil Paketleri • 7/24 Destek",

book:"Rezervasyon Yap",

services:"Hizmetlerimiz",

booking:"Size Uygun Oteli Bulun",
adults:"Yetişkin",
children:"Çocuk",
babies:"Bebek",
fullname:"Ad Soyad",
phone:"Telefon Numarası",
email:"E-posta",
hotel:"Otel Seçiniz",
checkin:"Giriş Tarihi",
checkout:"Çıkış Tarihi",
requests:"Özel İstekler",
send:"Rezervasyonu WhatsApp ile Gönder"

},

ar:{

home:"الرئيسية",
hotels:"الفنادق",
tours:"الجولات",
transfers:"النقل",
reservation:"الحجز",
contact:"اتصل بنا",

heroTitle:"اكتشف تركيا مع Nexora Travel",

heroText:"فنادق فاخرة • نقل VIP • جولات يومية • باقات سياحية • دعم 24/7",

book:"احجز الآن",

services:"خدماتنا",

booking:"ابحث عن الفندق المناسب",
adults:"البالغون",
children:"الأطفال",
babies:"الرضع",
fullname:"الاسم الكامل",
phone:"رقم الهاتف",
email:"البريد الإلكتروني",
hotel:"اختر الفندق",
checkin:"تاريخ الدخول",
checkout:"تاريخ المغادرة",
requests:"طلبات خاصة",
send:"إرسال الحجز عبر واتساب"

}

};

// ======================

function changeLanguage(lang){

document.documentElement.lang=lang;

if(lang==="ar"){

document.body.style.direction="rtl";

}

else{

document.body.style.direction="ltr";

}

const t=translations[lang];

document.getElementById("nav-home").innerHTML=t.home;

document.getElementById("nav-hotels").innerHTML=t.hotels;

document.getElementById("nav-tours").innerHTML=t.tours;

document.getElementById("nav-transfers").innerHTML=t.transfers;

document.getElementById("nav-reservation").innerHTML=t.reservation;

document.getElementById("nav-contact").innerHTML=t.contact;

document.querySelector(".heroContent h1").innerHTML=t.heroTitle;

document.querySelector(".heroContent p").innerHTML=t.heroText;

document.querySelector(".reserveBtn").innerHTML=t.book;

document.querySelector(".bookingBox h2").innerHTML=t.booking;

document.querySelector(".services .sectionTitle h2").innerHTML=t.services;

localStorage.setItem("language",lang);

}

// ======================

const saved=localStorage.getItem("language");

if(saved){

changeLanguage(saved);

}

// ======================

const buttons=document.querySelectorAll(".languages button");

buttons[0].onclick=()=>changeLanguage("tr");

buttons[1].onclick=()=>changeLanguage("en");

buttons[2].onclick=()=>changeLanguage("ar");