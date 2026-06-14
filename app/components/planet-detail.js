import { DETAIL_CSS } from "../styles/detailStyles.js";
import { renderListFromUrls } from "../utils/render-list-from-urls.js";

class PlanetDetail extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._data = null;
	}
	set data(planet) {
		this._data = planet;
		this.render();
	}

	renderLists() {
		const { films, residents } = this._data;
		renderListFromUrls({
			arr: films,
			container: this.shadowRoot.getElementById("films"),
			entity: ENTITIES.films,
			prop: "title",
		});
		renderListFromUrls({
			arr: residents,
			container: this.shadowRoot.getElementById("residents"),
			entity: ENTITIES.people,
			prop: "name",
		});
	}

	render() {
		if (!this._data) return;

		const planet = this._data;

		this.shadowRoot.innerHTML = `
     <style>
         ${DETAIL_CSS}
     </style>
     <div class="detail">
         <header class="detail__header">
             <h2 class="detail__title">${planet.name}</h2>
         </header>

         <div class="detail__grid">
             <section class="detail__section">
                 <h3 class="detail__section-title">Physical Characteristics</h3>
                 <ul class="detail__list">
                     <li><span class="label">Diameter:</span> <span class="value">${
							planet.diameter
						} Km</span></li>
                     <li><span class="label">Climate:</span> <span class="value">${
							planet.climate
						}</span></li>
                     <li><span class="label">Terrain:</span> <span class="value">${
							planet.terrain
						}</span></li>
                     <li><span class="label">Gravity:</span> <span class="value">${
							planet.gravity
						}</span></li>
                     <li><span class="label">Surface Water:</span> <span class="value">${
							planet.surface_water
						}</span></li>
                 </ul>

                 <h3 class="detail__section-title">Orbital Information</h3>
                 <ul class="detail__list">
                     <li><span class="label">Rotation period:</span> <span class="value">${
							planet.rotation_period
						}</span></li>
                     <li><span class="label">Orbital period:</span> <span class="value">${
							planet.orbital_period
						}</span></li>
                     <li><span class="label">Population:</span> <span class="value">${
							planet.population
						}</span></li>
                 </ul>
             </section>

             <section class="detail__section">
                 ${
						planet?.films?.length
							? ` <h3 class="detail__section-title">Films</h3>
                 <ul id="films" class="detail__relations"></ul>`
							: ""
					}

                 ${
						planet?.residents?.length
							? ` <h3 class="detail__section-title">Residents</h3>
                 <ul id="residents" class="detail__relations"></ul>`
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

customElements.define("planet-detail", PlanetDetail);
