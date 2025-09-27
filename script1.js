const nameEl = document.querySelector(".name");
const dobEl = document.querySelector(".dob");
const jobEl = document.querySelector(".job");
const goalEl = document.querySelector(".goal");
const button = document.getElementById("changeBtn");
button.addEventListener("click", () => {
    nameEl.style.color = "blue";
    dobEl.style.color = "green";
    jobEl.style.color = "purple";
    goalEl.style.color = "orange";
});