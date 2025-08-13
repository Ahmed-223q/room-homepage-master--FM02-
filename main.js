let navbar = document.getElementById("navbar");
let openBtn = document.getElementById("openBtn");
let closeBtn = document.getElementById("closeBtn");
let AllContent = document.getElementById("allContent");
let img1 = document.getElementById("fristImg");
let img2 = document.getElementById("secondImg");
let img3 = document.getElementById("thridImg");
//
openBtn.addEventListener("click", () => {
  navbar.classList.add("show");
  AllContent.style.filter = "blur(5px)";
});

closeBtn.addEventListener("click", () => {
  navbar.classList.remove("show");
  AllContent.style.filter = "blur(0px)";
});
//
if (window.innerWidth <= 386) {
  img1.src = "./images/mobile-image-hero-1.jpg";
  img2.src = "./images/mobile-image-hero-2.jpg";
  img3.src = "./images/mobile-image-hero-3.jpg";
} else {
  img1.src = "./images/desktop-image-hero-1.jpg";
  img2.src = "./images/desktop-image-hero-2.jpg";
  img3.src = "./images/desktop-image-hero-3.jpg";
}
window.addEventListener("resize", () => {
  if (window.innerWidth <= 386) {
    img1.src = "./images/mobile-image-hero-1.jpg";
    img2.src = "./images/mobile-image-hero-2.jpg";
    img3.src = "./images/mobile-image-hero-3.jpg";
  } else {
    img1.src = "./images/desktop-image-hero-1.jpg";
    img2.src = "./images/desktop-image-hero-2.jpg";
    img3.src = "./images/desktop-image-hero-3.jpg";
  }
});
