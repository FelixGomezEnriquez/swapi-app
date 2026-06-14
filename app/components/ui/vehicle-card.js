import { getIdFromUrl } from "../helpers.js";

export const VehicleCard = ({
	name,
	model,
	vehicle_class,
	cargo_capacity,
	max_atmosphering_speed,
	url,
}) => {
	const id = getIdFromUrl(url);

	return `
        <div class='list-card'>
            <h3 class='list-card__title'>${name}</h3>
            <div class='list-card__details'>
                <span class='list-card__label'>Model</span> <span class='list-card__value'>${model}</span>
                <span>Vehicle Class</span> <span>${vehicle_class}</span>
                <span>Cargo Capacity</span> <span>${cargo_capacity} kg</span>
                <span>Max Atmosphering Speed</span> <span>${max_atmosphering_speed} km/h</span>
            </div>
            <div class='list-card__actions'>
                <a href='#/vehicles/${id}'>Ver detalle</a>
            </div>
        </div>`;
};
