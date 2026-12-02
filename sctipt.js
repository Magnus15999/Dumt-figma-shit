function openNav() {
  document.getElementById("meny").style.width = "250px";
}

function closeNav(event) {
  if (!meny.contains(event.target) && !menyknapp.contains(event.target)) {
    document.getElementById("meny").style.width = "0";
  }
}

let meny = document.getElementById("meny");
let menyknapp = document.getElementById("menyknapp");

document.addEventListener("click", closeNav);
menyknapp.onclick = openNav;
