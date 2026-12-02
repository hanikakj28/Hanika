
// ================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// ================================================

const MY_NAME = "Hanika";

const MY_BRANCH = "1st Year Engineering Student CSE DS";

const MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#3b82f6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/";

const LINKEDIN_URL = "https://www.linkedin.com/";

const SKILLS = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Git & GitHub",
    "VS Code",
    "REST APIs"
];

const HOBBIES = [
    "🏏 Cricket",
    "♟️ Chess",
    "🎨 Poster Design",
    "🤖 Robotics & Tinkering",
    "🎵 Music"
];

const PROJECTS = [
    "Weather JSON Explorer | Fetched live weather data using JavaScript",
    "AI Study Buddy | Interactive prompt assistant powered by Groq API",
    "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// ================================================
// DO NOT EDIT BELOW THIS LINE
// ================================================


// Apply website colors
document.documentElement.style.setProperty(
    "--theme-color", THEME_COLOR
);

document.documentElement.style.setProperty(
    "--background-color", BACKGROUND_COLOR
);

document.documentElement.style.setProperty(
    "--card-color", CARD_COLOR
);


// Display personal information
document.getElementById("name").innerHTML =
    MY_NAME + '<span>.</span>';

document.getElementById("branch").textContent = MY_BRANCH;

document.getElementById("bio").textContent = MY_BIO;

document.getElementById("footerName").textContent = MY_NAME;


// Social links
document.getElementById("githubLink").href = GITHUB_URL;

document.getElementById("linkedinLink").href = LINKEDIN_URL;


// Render skills
const skillsGrid = document.getElementById("skillsGrid");

SKILLS.forEach(function(skill) {
    const card = document.createElement("div");

    card.className = "skill-card";
    card.textContent = skill;

    skillsGrid.appendChild(card);
});


// Render projects
const projectsGrid = document.getElementById("projectsGrid");

PROJECTS.forEach(function(project, index) {
    const parts = project.split("|");

    const title = parts[0].trim();
    const description = parts.slice(1).join("|").trim();

    const card = document.createElement("div");

    card.className = "project-card";

    card.innerHTML = `
        <span class="project-number">
            PROJECT 0${index + 1}
        </span>

        <h3></h3>
        <p></p>
    `;

    card.querySelector("h3").textContent = title;
    card.querySelector("p").textContent = description;

    projectsGrid.appendChild(card);
});


// Render hobbies
const hobbiesGrid = document.getElementById("hobbiesGrid");

function addHobbyCard(hobby) {
    const card = document.createElement("div");

    card.className = "hobby-card";

    const icon = hobby.split(" ")[0];
    const label = hobby.substring(icon.length).trim();

    const emoji = document.createElement("span");
    emoji.textContent = icon;

    const name = document.createElement("p");
    name.textContent = label;

    card.appendChild(emoji);
    card.appendChild(name);

    hobbiesGrid.appendChild(card);
}


// Display original hobbies
HOBBIES.forEach(function(hobby) {
    addHobbyCard(hobby);
});


// Add new hobby
const hobbyInput = document.getElementById("hobbyInput");

const addHobbyBtn = document.getElementById("addHobbyBtn");

function addNewHobby() {
    const hobby = hobbyInput.value.trim();

    if (hobby === "") {
        alert("Please enter a hobby first!");
        return;
    }

    addHobbyCard(hobby);

    hobbyInput.value = "";
    hobbyInput.focus();
}

addHobbyBtn.addEventListener("click", addNewHobby);


// Allow Enter key to add hobbies
hobbyInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addNewHobby();
    }
});


// Mobile navigation menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});
