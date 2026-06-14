import { getEntityDetailData } from "../api/api.js";
import "../components/people-detail.js";
import "../components/film-detail.js";
import "../components/planet-detail.js";
import "../components/species-detail.js";
import "../components/vehicle-detail.js";
import "../components/starship-detail.js";

export const EntityDetail = async ({ id, entity }) => {
	const container = document.createElement("section");
	container.classList.add("entity-detail");
	container.innerHTML = `
    <a class="back-link" href="#/${entity}"> ↩ - Back to ${entity}</a>
  `;
	try {
		const listData = await getEntityDetailData({ id, entity });

		const componentMap = {
			people: "people-detail",
			films: "film-detail",
			planets: "planet-detail",
			species: "species-detail",
			vehicles: "vehicle-detail",
			starships: "starship-detail",
		};

		const tag = componentMap[entity];
		const element = document.createElement(tag);
		element.data = listData;
		container.appendChild(element);
	} catch (error) {
		console.error(error);
		const errorParagraph = document.createElement("p");
		errorParagraph.innerHTML = "Ha ocurrido un error inesperado";
		container.appendChild(errorParagraph);
		return container;
	}

	return container;
};
