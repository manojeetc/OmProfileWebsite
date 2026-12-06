const profileRail = document.createElement("aside");
profileRail.className = "profile-rail";
profileRail.setAttribute("aria-label", "Om Chatterjee profile");

const isHomePage = Boolean(document.querySelector(".cv-sidebar"));
const isPagesDirectory = window.location.pathname.includes("/pages/");
const pagePrefix = isPagesDirectory ? "" : "pages/";
const homeHref = isPagesDirectory ? "../index.html" : "index.html";
const profileImagePath = isPagesDirectory ? "../images/profile-headshot.png" : "images/profile-headshot.png";
const profileImage = new URL(profileImagePath, window.location.href).href;
const selectedTheme = localStorage.getItem("om-theme") === "dark" ? "dark" : "light";
document.documentElement.dataset.theme = selectedTheme;

let themeToggle = document.querySelector("[data-theme-toggle]");
if (!themeToggle) {
  themeToggle = document.createElement("button");
  themeToggle.className = "theme-toggle";
  themeToggle.type = "button";
  themeToggle.dataset.themeToggle = "";
  themeToggle.title = "Switch theme";
}

function updateThemeToggle() {
  const isDark = document.documentElement.dataset.theme !== "light";
  themeToggle.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

updateThemeToggle();
if (!themeToggle.isConnected) {
  const navigation = document.querySelector(".page-nav, .nav-links");
  const header = document.querySelector(".detail-nav, .nav-inner");
  (navigation ?? header)?.append(themeToggle);
}

const hasInlineThemeHandler = [...document.scripts].some((script) =>
  !script.src && /(?:themeButton|themeToggle)\.addEventListener\(['"]click/.test(script.textContent),
);
if (!hasInlineThemeHandler) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("om-theme", nextTheme);
    updateThemeToggle();
  });
}

const railNavigation = isHomePage
  ? document.querySelector(".cv-sidebar nav")?.innerHTML ?? ""
  : `
    <a href="${homeHref}">Curriculum vitae</a>
    <a href="${pagePrefix}achievements.html">Achievements</a>
    <a href="${pagePrefix}skills.html">Skills</a>
    <a href="${pagePrefix}project-portfolio.html">Projects</a>
    <a href="${pagePrefix}publications.html">Publications</a>
  `;
const railTagKey = isHomePage
  ? document.querySelector(".cv-tag-legend")?.outerHTML ?? ""
  : "";
const railSiteNavigation = isHomePage
  ? `
    <a href="${pagePrefix}achievements.html">Achievements</a>
    <a href="${pagePrefix}skills.html">Skills</a>
    <a href="${pagePrefix}project-portfolio.html">Projects</a>
    <a href="${pagePrefix}publications.html">Publications</a>
  `
  : "";

profileRail.innerHTML = `
  <img class="profile-rail-photo" src="${profileImage}" alt="Portrait of Om Chatterjee">
  <h2>Om Chatterjee</h2>
  <p class="profile-rail-role">Student · Builder</p>
  <ul class="profile-rail-contact">
    <li><span aria-hidden="true">✉</span><a href="mailto:om_chatterjee@outlook.com">om_chatterjee@outlook.com</a></li>
    <li><span aria-hidden="true">◇</span><a href="https://github.com/gandalfrepos/" target="_blank" rel="noopener">GitHub</a></li>
  </ul>
  ${isHomePage ? `<nav class="profile-rail-site-links" aria-label="Portfolio pages">${railSiteNavigation}</nav>` : ""}
  <nav class="profile-rail-links" aria-label="${isHomePage ? "CV sections" : "Site sections"}">
    ${railNavigation}
  </nav>
  ${isHomePage ? railTagKey : ""}
`;

document.body.classList.add("profile-rail-active");
document.body.insertBefore(profileRail, document.body.firstChild);
