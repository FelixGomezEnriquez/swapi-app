const SWAPI_ENDPOINT = "https://swapi.py4e.com/api/";

const ENTITIES = {
	people: "people",
	films: "films",
	species: "species",
	starships: "starships",
	vehicles: "vehicles",
	planets: "planets",
};

const CATEGORIES_CARDS = [
	{
		icon: "👤",
		title: "People",
		description: "Explore the characters of the Star Wars universe",
		link: "#/people",
	},
	{
		icon: "🪐",
		title: "Planets",
		description: "Discover the planets in the Star Wars galaxy",
		link: "#/planets",
	},
	{
		icon: "🛸",
		title: "Starships",
		description: "Learn about the starships used in the saga",
		link: "#/starships",
	},
	{
		icon: "🚗",
		title: "Vehicles",
		description: "Find out more about the vehicles in Star Wars",
		link: "#/vehicles",
	},
	{
		icon: "🧬",
		title: "Species",
		description: "Get to know the species that inhabit the galaxy",
		link: "#/species",
	},
	{
		icon: "🎬",
		title: "Films",
		description: "Watch the films that started it all",
		link: "#/films",
	},
];
export { ENTITIES, CATEGORIES_CARDS, SWAPI_ENDPOINT };
