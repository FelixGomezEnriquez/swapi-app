import { getIdFromUrl } from "../helpers.js";

export const PlanetCard = ({ name, population, climate, terrain, url }) => {
	const id = getIdFromUrl(url);

	return `
        <div class='list-card' style="background-color:#f7f8f8">
            <h3 class='list-card__title'>${name}</h3>
            <div class='list-card__details'>
                <span class='list-card__label'>Population</span> <span class='list-card__value'>${population}
                    inhabitants</span>
                <span class='list-card__label'>Climate</span> <span class='list-card__value'>${climate}</span>
                <span class='list-card__label'>Terrain</span> <span class='list-card__value'>${terrain}</span>
            </div>
            <div class='list-card__actions'>
                <a href='#/planets/${id}'>View Details</a>
            </div>
        </div>`;
};
