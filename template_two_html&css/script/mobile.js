let toggleMenu = document.querySelector(".toggle-menu");
let ulHeader = document.querySelector("header .container nav ul");
toggleMenu.addEventListener("click", function (e) {
  if (ulHeader.style.display === "none") {
    ulHeader.style.cssText = `display: flex;
    flex-direction: column;
    position: absolute;
    left: 0;
    top: 100%;
    width: 100%;
    background-color: black;
    opacity: 0.7;
  `;
  } else {
    ulHeader.style.display = "none";
  }
});
