
const myButton = document.querySelector('.cta-button');
myButton.addEventListener('click', () -> {
console.log("Button was clicked!");
alert("Welcome to my interactive portfolio!");
})








const cons
btn.addEventLister('click', () -> {
if (text.style.display === "none") {
text.style.display = "block";
btn.innerText = "Hide Details";
} else {
text.style.display = "none";
btn.innerText = "Read More";
} 
}









const themeBtn= = document.createElement('button');
themeBtn.innerText = "Toggle Dark Mode";
document.body.prepend(themeBtn);
themeBtn.addEventListener('click', () -> {
document.body.classList.toggle('dark-mode'); });

