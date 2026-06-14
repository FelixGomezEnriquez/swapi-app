import { getIdFromUrl } from "../helpers.js";

export const PeopleCard = ({ name, height, eye_color, birth_year, url }) => {
	const id = getIdFromUrl(url);

	return `
    <div class='list-card'>
        <h3 class='list-card__title'>${name}</h3>
        <div class='list-card__details'>
            <span class='list-card__label'>Height</span> <span class='list-card__value'>${height} cm</span>
            <span class='list-card__label'>Birth Year</span> <span class='list-card__value'>${birth_year}</span>
            <span class='list-card__label'>Eye Color</span> <span class='list-card__value'>${eye_color}</span>
        </div>
        <div class='list-card__actions'>
            <a href='#/people/${id}'>View Details</a>
        </div>
    </div>
  `;
};
