import { Home } from "../pages/home.js";
import { Error } from "../pages/error.js";
import { EntityList } from "../pages/entity-list.js";
import { PeopleCard } from "../components/ui/people-card.js";
import { EntityDetail } from "../pages/entity-detail.js";
import { FilmCard } from "../components/ui/film-card.js";
import { PlanetCard } from "../components/ui/planet-card.js";
import { SpeciesCard } from "../components/ui/species-card.js";
import { VehicleCard } from "../components/ui/vehicle-card.js";
import { StarshipCard } from "../components/ui/starship-card.js";
import { ENTITIES } from "../constants.js";

export const routes = {
	"#/": { component: Home },
	"#/people": {
		component: EntityList,
		getParams: () => ({
			entity: ENTITIES.people,
			itemCard: PeopleCard,
		}),
	},
	"#/people/:id": {
		component: EntityDetail,
		getParams: (parts) => ({ entity: ENTITIES.people, id: parts[2] }),
	},
	"#/films": {
		component: EntityList,
		getParams: () => ({ entity: ENTITIES.films, itemCard: FilmCard }),
	},
	"#/films/:id": {
		component: EntityDetail,
		getParams: (parts) => ({ entity: ENTITIES.films, id: parts[2] }),
	},
	"#/planets": {
		component: EntityList,
		getParams: () => ({ entity: ENTITIES.planets, itemCard: PlanetCard }),
	},
	"#/planets/:id": {
		component: EntityDetail,
		getParams: (parts) => ({ entity: ENTITIES.planets, id: parts[2] }),
	},
	"#/species": {
		component: EntityList,
		getParams: () => ({
			entity: ENTITIES.species,
			itemCard: SpeciesCard,
		}),
	},
	"#/species/:id": {
		component: EntityDetail,
		getParams: (parts) => ({ entity: ENTITIES.species, id: parts[2] }),
	},
	"#/vehicles": {
		component: EntityList,
		getParams: () => ({
			entity: ENTITIES.vehicles,
			itemCard: VehicleCard,
		}),
	},
	"#/vehicles/:id": {
		component: EntityDetail,
		getParams: (parts) => ({ entity: ENTITIES.vehicles, id: parts[2] }),
	},
	"#/starships": {
		component: EntityList,
		getParams: () => ({
			entity: ENTITIES.starships,
			itemCard: StarshipCard,
		}),
	},
	"#/starships/:id": {
		component: EntityDetail,
		getParams: (parts) => ({ entity: ENTITIES.starships, id: parts[2] }),
	},
	"*": { component: Error },
};
