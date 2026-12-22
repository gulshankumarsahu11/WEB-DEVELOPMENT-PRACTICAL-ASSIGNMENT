const btn = document.getElementById("moreBtn");
const skills = document.getElementById("skills");
btn.addEventListener("click", () => {
  skills.hidden = !skills.hidden;
  btn.textContent = skills.hidden ? "Show skills" : "Hide skills";
});
