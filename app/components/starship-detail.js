import { DETAIL_CSS } from "../styles/detailStyles.js";
import { renderListFromUrls } from "../utils/render-list-from-urls.js";

class StarshipDetail extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._data = null;
	}
	set data(starship) {
		this._data = starship;
		this.render();
	}

	renderLists() {
		const { films, pilots } = this._data;
		renderListFromUrls({
			arr: films,
			container: this.shadowRoot.getElementById("films"),
			entity: ENTITIES.films,
			prop: "title",
		});
		renderListFromUrls({
			arr: pilots,
			container: this.shadowRoot.getElementById("pilots"),
			entity: ENTITIES.people,
			prop: "name",
		});
	}

	render() {
		if (!this._data) return;

		const starship = this._data;
		this.shadowRoot.innerHTML = `
     <style>
         ${DETAIL_CSS}
     </style>
     <div class="detail">
         <header class="detail__header">
             <h2 class="detail__title">${starship.name}</h2>
         </header>

         <div class="detail__grid">
             <section class="detail__section">
                 <h3 class="detail__section-title">Technical Specifications</h3>
                 <ul class="detail__list">
                     <li><span class="label">Model:</span> <span class="value">${
							starship.model
						}</span></li>
                     <li><span class="label">Manufacturer:</span> <span class="value">${
							starship.manufacturer
						}</span></li>
                     <li><span class="label">Class:</span> <span class="value">${
							starship.starship_class
						}</span></li>
                     <li><span class="label">Length:</span> <span class="value">${
							starship.length
						} M</span></li>
                     <li><span class="label">Max Speed:</span> <span class="value">${
							starship.max_atmosphering_speed
						} km/h</span></li>
                     <li><span class="label">MGLT(Megalight per hour):</span> <span class="value">${
							starship.MGLT
						}</span></li>
                     <li><span class="label">Hyperdrive Rating:</span> <span class="value">${
							starship.hyperdrive_rating
						}</span></li>
                 </ul>

                 <h3 class="detail__section-title">Capacity & Performance</h3>
                 <ul class="detail__list">
                     <li><span class="label">Cost:</span> <span class="value">${
							starship.cost_in_credits
						}</span></li>
                     <li><span class="label">Crew:</span> <span class="value">${
							starship.crew
						}</span></li>
                     <li><span class="label">Passengers:</span> <span class="value">${
							starship.passengers
						}</span></li>
                     <li><span class="label">Cargo Capacity:</span> <span class="value">${
							starship.cargo_capacity
						}</span></li>
                     <li><span class="label">Consumables:</span> <span class="value">${
							starship.consumables
						}</span></li>
                 </ul>
             </section>
             <section class="detail__section">
                 ${
						starship?.films?.length
							? ` <h3 class="detail__section-title">Films</h3>
                 <ul id="films" class="detail__relations"></ul>`
							: ""
					}
                 ${
						starship?.pilots?.length
							? ` <h3 class="detail__section-title">Pilots</h3>
                 <ul id="pilots" class="detail__relations"></ul>`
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

customElements.define("starship-detail", StarshipDetail);
