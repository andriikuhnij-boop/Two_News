const darkMode = document.querySelector("#darkMode");
const lightMode = document.querySelector("#lightMode");
const body = document.querySelector("body");
darkMode.addEventListener("click", darkTheme);
function darkTheme() {
  body.classList.add("dark-theme");
}

lightMode.addEventListener("click", lightTheme);
function lightTheme() {
  body.classList.remove("dark-theme");
}

const overlay = document.getElementById("overlay");
const acceptBtn = document.getElementById("accept");
const closeBtn = document.getElementById("close");

if (document.cookie.indexOf("acceptedCookies=yes") !== -1) {
  overlay.style.display = "none";
  body.style.overflowY = "";
} else {
  body.style.overflowY = "hidden";
  overlay.style.display = "flex";
}

function acceptCookies() {
  document.cookie =
    "acceptedCookies=yes; max-age=" + 30 * 24 * 60 * 60 + "; path=/";
  overlay.style.display = "none";
  body.style.overflowY = "";
}

acceptBtn.addEventListener("click", acceptCookies);
closeBtn.addEventListener("click", function () {
  alert("Ви відмовилися від cookie. Доступ до сайту обмежено.");
  window.location.href = "https://google.com";
});

const heart = document.querySelector('.heart');
const likesNumber = document.querySelector('.likes-number');
heart.addEventListener('click', function() {
heart.classList.toggle('added');
let likes = Number(likesNumber.textContent);
if (heart.classList.contains('added')){
likesNumber.textContent = likes + 1;
}
else {
likesNumber.textContent = likes - 1;
}
});

const burgerBtn = document.getElementById("burgerBtn");
const sideMenu = document.getElementById("sideMenu");
const closeMenu = document.getElementById("closeMenu");

burgerBtn.addEventListener("click", () => {
sideMenu.classList.remove("hidden");
burgerBtn.style.display = "none"; 
});

closeMenu.addEventListener("click", () => {
sideMenu.classList.add("hidden");
burgerBtn.style.display = "block";
});

function logout() {
localStorage.clear();

document.querySelectorAll(".container").forEach((container) => {
container.classList.remove("active");
container.style.display = "none";
});

document.getElementById("sideMenu").classList.add("hidden");
document.getElementById("burgerBtn").style.display = "block";
}

const btn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
btn.style.display = "block";
} else {
btn.style.display = "none";
}
};

btn.onclick = function () {
window.scrollTo({
top: 0,
behavior: "smooth"
});
};

const union = document.getElementById("switchImg");

union.addEventListener("click", () => {
if (union.src.includes("Union.png")) {
  union.src = "img/Icon Frame.png";
} else {
  union.src = "img/Union.png";
}
});

const share = document.querySelector('.share');
const likeNumber = document.querySelector('.likes-number');
share.addEventListener('click', function() {
share.classList.toggle('added');
let like = Number(likeNumber.textContent);
if (share.classList.contains('added')){
likeNumber.textContent = like + 1;
}
else {
likeNumber.textContent = like - 1;
}
});

const coment = document.getElementById("switchImg");

coment.addEventListener("click", () => {
if (coment.src.includes("Comment.png")) {
  coment.src = "img/Comment.png";
} 
else {
img.src = "img/Comment.png";
}
});