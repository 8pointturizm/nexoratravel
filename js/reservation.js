const form = document.getElementById("reservationForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const hotel=document.getElementById("hotel").value;

const checkin=document.getElementById("checkin").value;

const checkout=document.getElementById("checkout").value;

const adults=document.getElementById("adults").value;

const children=document.getElementById("children").value;

const babies=document.getElementById("babies").value;

const name=document.getElementById("name").value;

const phone=document.getElementById("phone").value;

const message=

`🏨 Nexora Travel Reservation

👤 Name: ${name}

📞 Phone: ${phone}

🏨 Hotel: ${hotel}

📅 Check In: ${checkin}

📅 Check Out: ${checkout}

👨 Adults: ${adults}

👧 Children: ${children}

👶 Babies: ${babies}`;

window.open(

"https://wa.me/905301041699?text="+encodeURIComponent(message),

"_blank"

);

});

}