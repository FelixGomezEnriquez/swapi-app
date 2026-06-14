import { DETAIL_CSS } from "../styles/detailStyles.js";
import { renderListFromUrls } from "../utils/render-list-from-urls.js";

class VehicleDetail extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._data = null;
	}
	set data(vehicle) {
		this._data = vehicle;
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

		const vehicle = this._data;

		this.shadowRoot.innerHTML = `
      <style>
          ${DETAIL_CSS}
      </style>
      <div class="detail">
          <header class="detail__header">
              <h2 class="detail__title">${vehicle.name}</h2>
          </header>

          <div class="detail__grid">
              <section class="detail__section">
                  <h3 class="detail__section-title">Technical Specifications</h3>
                  <ul class="detail__list">
                      <li><span class="label">Model:</span> <span class="value">${
							vehicle.model
						}</span></li>
                      <li><span class="label">Manufacturer:</span> <span class="value">${
							vehicle.manufacturer
						}</span></li>
                      <li><span class="label">Class:</span> <span class="value">${
							vehicle.vehicle_class
						}</span></li>
                      <li><span class="label">Length:</span> <span class="value">${
							vehicle.length
						} M</span></li>
                      <li><span class="label">Max Speed:</span> <span class="value">${
							vehicle.max_atmosphering_speed
						}km/h</span></li>
                      <li><span class="label">Cost:</span> <span class="value">${
							vehicle.cost_in_credits
						}</span></li>
                  </ul>

                  <h3 class="detail__section-title">Capacity & Performance</h3>
                  <ul class="detail__list">
                      <li><span class="label">Crew:</span> <span class="value">${
							vehicle.crew
						}</span></li>
                      <li><span class="label">Passengers:</span> <span class="value">${
							vehicle.passengers
						}</span></li>
                      <li><span class="label">Cargo Capacity:</span> <span class="value">${
							vehicle.cargo_capacity
						} Kg</span></li>
                      <li><span class="label">Consumables:</span> <span class="value">${
							vehicle.consumables
						}</span></li>
                  </ul>
              </section>
              <section class="detail__section">
                  ${
						vehicle?.films?.length
							? ` <h3 class="detail__section-title">Films</h3>
                  <ul id="films" class="detail__relations"></ul>`
							: ""
					}
                  ${
						vehicle?.pilots?.length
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

customElements.define("vehicle-detail", VehicleDetail);
