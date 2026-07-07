const body = document.getElementById("body");
const image = document.getElementById("themeImage");
const button = document.getElementById("themeBtn");

let darkMode = false;

button.addEventListener("click", () => {

  darkMode = !darkMode;

  if (darkMode) {

    body.classList.remove("bg-white", "text-black");
    body.classList.add("bg-black", "text-white");

    image.src = "dark.jpg";

    button.innerText = "Light Mode";
    button.classList.remove("bg-black", "text-white");
    button.classList.add("bg-white", "text-black");

  } else {

    body.classList.remove("bg-black", "text-white");
    body.classList.add("bg-white", "text-black");

    image.src = "white.webp";

    button.innerText = "Dark Mode";
    button.classList.remove("bg-white", "text-black");
    button.classList.add("bg-black", "text-white");
  }

});