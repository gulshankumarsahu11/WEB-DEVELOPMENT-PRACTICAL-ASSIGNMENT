// Loads skills from student.json (works with Live Server and GitHub Pages)
fetch("student.json")
  .then(response => response.json())
  .then(data => {
    const list = document.getElementById("skillList");
    list.innerHTML = "";
    data.skills.forEach(skill => {
      const item = document.createElement("li");
      item.textContent = skill;
      list.appendChild(item);
    });
  })
  .catch(() => console.log("Open with Live Server to load student.json"));
