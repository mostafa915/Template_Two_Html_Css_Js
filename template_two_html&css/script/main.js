let lis = document.querySelectorAll("header .container nav ul li a");
lis.forEach((el) => {
  el.addEventListener("mouseenter", function (e) {
    lis.forEach((element) => {
      element.classList.remove("active");
    });
    e.target.className = "active";
  });
});
if (window.matchMedia("(max-width: 768px)").matches) {
  import("./mobile.js")
    .then(() => {
      console.log("Mobile script loaded");
    })
    .catch((err) => console.log(err));
}
let angleLeft = document.querySelector(".fa-angle-left");
let angleRight = document.querySelector(".fa-angle-right");
let bolltes = document.querySelectorAll(".landing .bolltes li");
console.log(bolltes);
angleRight.addEventListener("click", function (e) {
  let activeEle = document.querySelector(".bolltes .active");
  let next = activeEle.nextElementSibling;
  if (next) {
    activeEle.classList.remove("active");
    next.classList.add("active");
  }
  if (!next) {
    next = activeEle.parentElement.firstElementChild;
  }
  activeEle.classList.remove("active");
  next.classList.add("active");
});
angleLeft.addEventListener("click", function (e) {
  let active = document.querySelector(".bolltes .active");
  let elementBeforeActive = active.previousElementSibling;
  console.log(elementBeforeActive);
  if (elementBeforeActive) {
    active.classList.remove("active");
    elementBeforeActive.classList.add("active");
  }
  if (!elementBeforeActive) {
    elementBeforeActive = active.parentElement.lastElementChild;
  }
  active.classList.remove("active");
  elementBeforeActive.classList.add("active");
});
let changeBackground = document.querySelectorAll(".landing .change-background");
changeBackground.forEach((el) => {
  let landing = document.querySelector(".landing");
  let textContentInLanding = document.querySelector(".landing .text .content");
  el.addEventListener("click", function (e) {
    if (
      document
        .querySelector(".landing .bolltes")
        .firstElementChild.classList.contains("active")
    ) {
      landing.style.backgroundImage = "url('../images/landing.jpg')";
      textContentInLanding.firstElementChild.innerHTML =
        "Hello World!<br />We Are Kasper We Make Art";
      textContentInLanding.lastElementChild.innerHTML = `
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus,
          vitae provident. Aut soluta numquam in consequatur deleniti veniam
          saepe cum natus laudantium dicta accusamus, eaque voluptatibus
          reprehenderit aliquam reiciendis ullam?`;
    } else if (
      document
        .querySelector(".landing .bolltes")
        .lastElementChild.classList.contains("active")
    ) {
      landing.style.backgroundImage = "url('../images/port3.jpg')";
      textContentInLanding.firstElementChild.innerHTML =
        "Welcome My Friend!<br />We Are Kasper We Love Arts";
      textContentInLanding.lastElementChild.innerHTML = `
      Art is the language of the soul, beyond words.
      It expresses emotions, ideas, and stories we cannot speak.
      Every color, shape, or sound carries a message.
      Art inspires, connects, and makes us feel alive.
      Even the simplest things can become beautiful works of art.`;
    } else {
      landing.style.backgroundImage = "url('../images/port4.jpg')";
      textContentInLanding.firstElementChild.innerHTML =
        "Hello Dear My Friend!<br />We Are Specilaize In Arts";
      textContentInLanding.lastElementChild.innerHTML = `Art opens doors to imagination and creativity.
It turns feelings and thoughts into visible forms.
Every brushstroke, note, or movement tells a story.
Through art, we connect with culture and humanity.
It inspires us to see the world in new ways`;
    }
  });
});
let lisInSuffle = document.querySelectorAll(".suffle li");
console.log(lisInSuffle);
lisInSuffle.forEach((el) => {
  el.addEventListener("click", function () {
    lisInSuffle.forEach((el) => {
      el.classList.remove("active");
    });
    el.classList.add("active");
  });
});
document.body.style.bottom;
let imgsChange = document.querySelectorAll(".portfolio .photo-container img");
// console.log(imgChange);
imgsChange.forEach((el) => {
  el.addEventListener("click", function (e) {
    el.nextElementSibling.classList.toggle("show");
    el.classList.toggle("transform");
  });
});
let allBoxs = document.querySelectorAll(".portfolio .all");
let appBoxs = document.querySelectorAll(".portfolio .app");
let wepBoxs = document.querySelectorAll(".portfolio .wep");
let photoBoxs = document.querySelectorAll(".portfolio .photo");
let printBoxs = document.querySelectorAll(".portfolio .print");
let appButton = document.querySelector(".portfolio .suffle .app-but ");
let photoButton = document.querySelector(".portfolio .suffle .photo-but ");
let wepButton = document.querySelector(".portfolio .suffle .wep-but ");
let printButton = document.querySelector(".portfolio .suffle .print-but ");
let allButton = document.querySelector(".portfolio .suffle .all-but ");
appButton.addEventListener("click", function () {
  allBoxs.forEach((el) => {
    if (el.classList.contains("app") === false) {
      el.style.display = "none";
    } else if (el.classList.contains("app")) {
      el.style.display = "block";
    }
  });
});
wepButton.addEventListener("click", function () {
  allBoxs.forEach((el) => {
    if (el.classList.contains("wep") === false) {
      el.style.display = "none";
    } else if (el.classList.contains("wep")) {
      el.style.display = "block";
    }
  });
});
photoButton.addEventListener("click", function () {
  allBoxs.forEach((el) => {
    if (el.classList.contains("photo") === false) {
      el.style.display = "none";
    } else if (el.classList.contains("photo")) {
      el.style.display = "block";
    }
  });
});
printButton.addEventListener("click", function () {
  allBoxs.forEach((el) => {
    if (el.classList.contains("print") === false) {
      el.style.display = "none";
    } else if (el.classList.contains("print")) {
      el.style.display = "block";
    }
  });
});
allButton.addEventListener("click", function () {
  allBoxs.forEach((el) => {
    el.style.display = "block";
  });
});
let date = new Date();
let year = date.getFullYear();
let spanDateInFooter = document.querySelector("footer .foot .year");
spanDateInFooter.innerHTML = `${year}`;
