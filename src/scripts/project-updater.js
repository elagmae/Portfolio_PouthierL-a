import Data from "../data/projects.json";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const base = import.meta.env.BASE_URL;

const project = Data.projects.find(
	item => item.id === id
);

window.SendToLink = function(link) {
    window.open(link, "_blank");
};

if (project) {

	document.querySelector("#project-date").textContent = project.date;

	const tagsContainer = document.querySelector("#tags");
	const scopeContainer = document.querySelector("#scope");

	tagsContainer.innerHTML = project.tags
		.map(tag => `<p>${tag}</p>`)
		.join("");

	scopeContainer.innerHTML = project.scope
		.map(scope => `<p>${scope}</p>`)
		.join("");

	document.querySelector("#project-name").textContent = project.name;

	document.querySelector("#project-description").textContent = project.description;

	document.querySelector("#project-contributions").textContent = project.contributions;

	document.querySelector("#project-conclusion").textContent = project.conclusion;

	const linksContainer = document.querySelector("#links");

	linksContainer.innerHTML = project.links.map(link => `
		<a href="${link.link}" class="link">
			<button onclick="SendToLink('${link.link}')"><img src="${base}icons/Back.svg"></button>
			<img src=${base + "projects/links/" + link.visual} alt=${link.name} />
			<h6>${link.name}</h6>
		</a>
	`).join("");

	const visualsContainer = document.querySelector("#visuals");

		visualsContainer.innerHTML = project.visuals.map(visual => `
        <div class="visual">
			<img src=${base + "projects/visuals/" + visual.visual} alt=${visual.name} />
			<h6>${visual.name}</h6>
        </div>
	`).join("");

}