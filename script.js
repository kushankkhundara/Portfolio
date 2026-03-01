// Typing Animation
const words = ["Data Science Student", "Data Analytics Intern", "Web Developer"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;
const typing = document.querySelector(".typing");

function type() {
if (i < words.length) {
if (!isDeleting && j <= words[i].length) {
currentWord = words[i].substring(0, j++);
typing.innerHTML = currentWord;
}
if (isDeleting && j >= 0) {
currentWord = words[i].substring(0, j--);
typing.innerHTML = currentWord;
}
if (j == words[i].length) isDeleting = true;
if (j == 0 && isDeleting) {
isDeleting = false;
i++;
if (i == words.length) i = 0;
}
}
setTimeout(type, 100);
}
type();

// Dark Mode Toggle
document.getElementById("theme-toggle").onclick = function(){
document.body.classList.toggle("light");
}

// Scroll Reveal
window.addEventListener("scroll", function(){
const reveals = document.querySelectorAll(".reveal");
reveals.forEach(reveal => {
const windowHeight = window.innerHeight;
const elementTop = reveal.getBoundingClientRect().top;
if(elementTop < windowHeight - 100){
reveal.classList.add("active");
}
});
});