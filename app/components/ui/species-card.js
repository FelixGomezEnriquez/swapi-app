import { getIdFromUrl } from "../helpers.js";

export const SpeciesCard = ({
	name,
	classification,
	designation,
	language,
	url,
}) => {
	const id = getIdFromUrl(url);

	return `
        <div class='list-card' style="background-color:#f7f8f8">
            <h3 class='list-card__title'>${name}</h3>
            <div class='list-card__details'>
                <span class='list-card__label'>Classification</span> <span class='list-card__value'>${classification}
                </span>
                <span class='list-card__label'>Designation</span> <span class='list-card__value'>${designation} </span>
                <span class='list-card__label'>Language</span> <span class='list-card__value'>${language} </span>
            </div>
            <div class='list-card__actions'>
                <a href='#/species/${id}'>View Details</a>
            </div>
        </div>`;
};
