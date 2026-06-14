import { renderListFromUrls } from "../utils/render-list-from-urls.js";
import { DETAIL_CSS } from "./../styles/detailStyles.js";

class FilmDetail extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._data = null;
	}

	set data(film) {
		this._data = film;
		this.render();
	}
	renderLists() {
		const { characters, planets, species, vehicles, starships } =
			this._data;
		renderListFromUrls({
			arr: characters,
			container: this.shadowRoot.getElementById("characters"),
			entity: ENTITIES.people,
			prop: "name",
		});

		renderListFromUrls({
			arr: planets,
			container: this.shadowRoot.getElementById("planets"),
			entity: ENTITIES.planets,
			prop: "name",
		});

		renderListFromUrls({
			arr: species,
			container: this.shadowRoot.getElementById("species"),
			entity: ENTITIES.species,
			prop: "name",
		});

		renderListFromUrls({
			arr: starships,
			container: this.shadowRoot.getElementById("starships"),
			entity: ENTITIES.starships,
			prop: "name",
		});

		renderListFromUrls({
			arr: vehicles,
			container: this.shadowRoot.getElementById("vehicles"),
			entity: ENTITIES.vehicles,
			prop: "name",
		});
	}
	render() {
		if (!this._data) return;
		const film = this._data;

		this.shadowRoot.innerHTML = `
     <style>
         ${DETAIL_CSS}
     </style>
     <div class="detail">
         <header class="detail__header">
             <h2 class="detail__title">${film.title}</h2>
         </header>

         <div class="detail__grid grid-1fr">
             <section class="detail__section">
                 <h3 class="detail__section-title">Films Details</h3>
                 <ul class="detail__list">
                     <li><span class="label">Opening crawl:</span> <span class="value">${
							film.opening_crawl
						}</span></li>
                     <li><span class="label">Director:</span> <span class="value">${
							film.director
						}</span></li>
                     <li><span class="label">Producer:</span> <span class="value">${
							film.producer
						}</span></li>
                 </ul>
             </section>

             <section class="detail__section">

                 ${
						film?.characters?.length
							? ` <h3 class="detail__section-title">Characters</h3>
                 <ul id="characters" class="detail__relations"></ul>`
							: ""
					}

                 ${
						film?.planets?.length
							? ` <h3 class="detail__section-title">Planets</h3>
                 <ul id="planets" class="detail__relations"></ul>`
							: ""
					}

                 ${
						film?.vehicles?.length
							? ` <h3 class="detail__section-title">Vehicles</h3>
                 <ul id="vehicles" class="detail__relations"></ul>`
							: ""
					}

                 ${
						film?.starships?.length
							? ` <h3 class="detail__section-title">Starships</h3>
                 <ul id="starships" class="detail__relations"></ul>`
							: ""
					}

                 ${
						film?.species?.length
							? ` <h3 class="detail__section-title">Starships</h3>
                 <ul id="species" class="detail__relations"></ul>`
							: ""
					}

             </section>
         </div>
     </div>
    `;

		// Render progresivo de listas
		this.renderLists();
	}
}

customElements.define("film-detail", FilmDetail);
