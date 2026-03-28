
// const skills = [
//   {
//     name: "HTML",
//     img: "https://cdn-icons-png.flaticon.com/512/732/732212.png"
//   },
//   {
//     name: "CSS",
//     img: "https://cdn-icons-png.flaticon.com/512/732/732190.png"
//   },
//   {
//     name: "JavaScript",
//     img: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
//   },
//   {
//     name: "Bootstrap",
//     img: "https://cdn-icons-png.flaticon.com/512/5968/5968672.png"
//   }
// ];

// let index = 0;

// const img = document.getElementById("skill-img");
// const name = document.getElementById("skill-name");

// document.querySelector(".next").onclick = () => {
//   index = (index + 1) % skills.length;
//   update();
// };

// document.querySelector(".prev").onclick = () => {
//   index = (index - 1 + skills.length) % skills.length;
//   update();
// };

// function update() {
//   img.src = skills[index].img;
//   name.textContent = skills[index].name;
// }
// // Get the button
// let myButton = document.getElementById("scrollTopBtn");

// // Show button when user scrolls down 100px
// window.onscroll = function () { scrollFunction() };

// function scrollFunction() {
//   if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
//     myButton.style.display = "block";
//   } else {
//     myButton.style.display = "none";
//   }
// }

// // Scroll to top when clicked
// myButton.addEventListener("click", function () {
//   window.scrollTo({
//     top: 0,
//     behavior: "smooth"
//   });
// });
// const scrollBtn = document.getElementById("scrollTopBtn");

// // إظهار الزر بعد التمرير
// window.addEventListener("scroll", () => {
//   if (window.scrollY > 200) {
//     scrollBtn.style.display = "block";
//   } else {
//     scrollBtn.style.display = "none";
//   }
// });
// Get the button:
let mybutton = document.getElementById("myBtn");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function () { scrollFunction() };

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
