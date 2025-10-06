// Project data
const projectsData = {
  easyjscript: {
    title: "EasyJscript",
    tech: "HTML, CSS, JavaScript, jQuery",
    cardImage: "../assets/easyJscript.png",
    description: [
      "Crafted and developed a responsive website using HTML, CSS, and jQuery for DOM manipulation.",
      "Organized content into topics, quizzes, and interactive examples to improve learner engagement.",
      "Implemented smooth scrolling, animations, and tab-based navigation to enhance UX."
    ],
    githubLink: "https://github.com/Pallavikandikanti846/EasyJscript-Project.git",
  },
  "kdrama-database": {
    title: "K-Drama Database",
    tech: "MySQL, SQL Functions, Views, Triggers",
    cardImage: "../assets/kdrama.png",
    description: [
      "Assembled and applied database schema with 5+ related tables including drama, viewership, and awards.",
      "Used SQL triggers to automatically insert current month/year when new drama records are added.",
      "Refined stored functions to calculate average viewership from platform and nation views.",
      "Developed SQL views for simplified querying of all-time hit dramas.",
      "Enabled real-world use cases such as filtering dramas by month and listing high-rated shows instantly.",
    ],
    githubLink: "https://github.com/Pallavikandikanti846/kdrama-database-project.git",
  },
  "doraemon-game": {
    title: "Doraemon Pancake Game",
    tech: "HTML, CSS, JavaScript, jQuery",
    cardImage: "../assets/dora.png",
    description: [
      "Designed and implemented a browser-based interactive game featuring Doraemon collecting doracakes behind environment props.",
      "Controlled character movement and animations using JavaScript with jQuery-driven event handling.",
      "Utilized audio API to integrate background music and click sounds for interactive feedback.",
      "Enabled real-time gameplay logic, including object reveals, animation pauses, and user feedback messages.",
    ],
    githubLink: "https://github.com/Pallavikandikanti846/doraemon-pancake-game.git",
  },
  "click-to-bloom": {
    title: "Click To Bloom",
    tech: "HTML, CSS, JavaScript",
    cardImage: "../assets/click-to-bloom.png", // <--- Remember to add an image for this project!
    description: [
      "Developed an interactive web experience allowing users to create blooming cherry blossom effects with a mouse click.",
      "Features aesthetic and calming design inspired by cherry blossoms, focusing on visual beauty and relaxation.",
      "Built using only HTML, CSS, and JavaScript, demonstrating clean code and no external library dependencies.",
      "Inspired by the 'Useless Web' concept, providing a joyful and purely aesthetic interactive page.",
    ],
    githubLink: "https://github.com/Pallavikandikanti846/Click-To-Bloom", // <--- IMPORTANT: Replace with the actual GitHub repository link for this project
  },
};

// Utility function to get query params
function getQueryParam(param) {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
}

// Render project data
function renderProject(projectId) {
  const project = projectsData[projectId];

  if (!project) {
    document.querySelector(".main-content").innerHTML = `<p style="color:#111; font-size:1.5em; text-align:center;">Project not found.</p>`;
    return;
  }

  document.getElementById("projectTitle").textContent = project.title;
  document.getElementById("projectTech").textContent = `Technologies: ${project.tech}`;
  document.getElementById("projectImage").src = project.cardImage;
  document.getElementById("projectImage").alt = `${project.title} Project Image`;

  // Populate description list
  const descList = document.getElementById("projectDescription");
  descList.innerHTML = "";
  project.description.forEach(desc => {
    const li = document.createElement("li");
    li.textContent = desc;
    descList.appendChild(li);
  });

  // Set GitHub link
  const githubLink = document.getElementById("githubLink");
  githubLink.href = project.githubLink;

  // Set nav current project title link
  const projectTitleNav = document.getElementById("projectTitleNav");
  projectTitleNav.textContent = project.title;
  projectTitleNav.href = `project.html?id=${projectId}`;
}

// On page load
document.addEventListener("DOMContentLoaded", () => {
  const projectId = getQueryParam("id");
  renderProject(projectId);
});
