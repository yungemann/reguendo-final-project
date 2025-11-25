const date = document.getElementById('date')
date.innerHTML = new Date().toDateString()
   
// Get the button:
let mybutton = document.getElementById("myBtn");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

function validateForm(){
let fname = document.getElementById("validationServer01").value;
let lastname = document.getElementById("validationServer02").value;
let email = document.getElementById("exampleFormControlInput1").value;
let number = document.getElementById("exampleFormControlInput2").value;
} 

errorMessage.innerHTML = "";
document.getElementById('errorMessage').style.color = 'red'

if(fname.length <=5){
    errorMessage.innerHTML = "Name must be more than five characters long"
}

if(lastname.length <=6){
    errorMessage.innerHTML = "Name must be more than six characters long"
}

if(!email.includes('.') || email.includes('@')){
    errorMessage.innerHTML="please enter a valid email address e.g example@gmail.com"
}

if(number.length !=11){
    errorMessage.innerHTML="enter a valid phone number";
    return false;
}