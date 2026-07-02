document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector("#menu-toggle");
  const burger = document.querySelector(".burger-btn");

  if (toggle && burger) {
    burger.addEventListener("click", function () {
      toggle.checked = !toggle.checked;
    });
  }
});