const hamburger = document.getElementById("hamburger");

const nav = document.getElementById("nav");

hamburger.addEventListener("click", function () {

    nav.classList.toggle("active");

    hamburger.classList.toggle("open");
});


window.addEventListener("scroll", function() {
    const header = document.querySelector(".cab");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header => {
  header.addEventListener("click", () => {
    const content = header.nextElementSibling;

    // toggle clase activa
    header.classList.toggle("active");

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
      content.classList.remove("open");
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      content.classList.add("open");
    }
  });
});