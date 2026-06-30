// Contact Form Validation

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been submitted successfully.");

form.reset();

});

}