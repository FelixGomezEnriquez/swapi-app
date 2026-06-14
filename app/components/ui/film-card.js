import { getIdFromUrl } from "../helpers.js";

export const FilmCard = ({
	title,
	director,
	producer,
	release_date,
	url,
	episode_id,
}) => {
	const id = getIdFromUrl(url);

	return `
        <div class='list-card'>
            <h3 class='list-card__title'>${title}</h3>
            <h4 class='list-card__subtitle'>Episode ${episode_id}</h4>
            <div class='list-card__details'>
                <span class='list-card__label'>Director</span> <span class='list-card__value'>${director}</span>
                <span class='list-card__label'>Producer</span> <span class='list-card__value'>${producer}</span>
                <span class='list-card__label'>Release Date</span> <span class='list-card__value'>${release_date}</span>
            </div>
            <div class='list-card__actions'>
                <a href='#/films/${id}'>View Details</a>
            </div>
        </div>`;
};
