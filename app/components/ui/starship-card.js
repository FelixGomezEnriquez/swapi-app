import { getIdFromUrl } from "../helpers.js";

export const StarshipCard = ({
	name,
	model,
	starship_class,
	cargo_capacity,
	max_atmosphering_speed,
	url,
}) => {
	const id = getIdFromUrl(url);

	return `
        <div class='list-card' style="background-color:#f7f8f8">
            <h3 class='list-card__title'>${name}</h3>
            <div class='list-card__details'>
                <span class='list-card__label'>Model</span> <span class='list-card__value'>${model}</span>
                <span class='list-card__label'>Starship Class</span> <span
                    class='list-card__value'>${starship_class}</span>
                <span class='list-card__label'>Cargo Capacity</span> <span class='list-card__value'>${cargo_capacity}
                    kg</span>
                <span class='list-card__label'>Max Atmosphering Speed</span> <span
                    class='list-card__value'>${max_atmosphering_speed} km/h</span>
            </div>
            <div class='list-card__actions'>
                <a href='#/starships/${id}'>View Details</a>
            </div>
        </div>`;
};
