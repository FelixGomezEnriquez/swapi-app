import { buildLink } from "../utils/build-links.js";
import { renderListFromUrls } from "../utils/render-list-from-urls.js";
import { DETAIL_CSS } from "./../styles/detailStyles.js";

class PeopleDetail extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._data = null;
	}
	set data(people) {
		this._data = people;
		this.render();
	}

	renderLists() {
		const { films, species, vehicles, starships } = this._data;
		renderListFromUrls({
			arr: films,
			container: this.shadowRoot.getElementById("films"),
			entity: ENTITIES.films,
			prop: "title",
		});
		renderListFromUrls({
			arr: vehicles,
			container: this.shadowRoot.getElementById("vehicles"),
			entity: ENTITIES.vehicles,
			prop: "name",
		});
		renderListFromUrls({
			arr: starships,
			container: this.shadowRoot.getElementById("starships"),
			entity: ENTITIES.starships,
			prop: "name",
		});
	}

	async render() {
		if (!this._data) return;

		const people = this._data;

		const homeworld = await buildLink({
			url: people.homeworld,
			entity: "planets",
			prop: "name",
		});

		this.shadowRoot.innerHTML = `
      <style>
          ${DETAIL_CSS}
      </style>
      <div class="detail">
          <header class="detail__header">
              <h2 class="detail__title">${people.name}</h2>
          </header>

          <div class="detail__grid">
              <section class="detail__section">
                  <h3 class="detail__section-title">Physical Characteristics</h3>
                  <ul class="detail__list">
                      <li><span class="label">Height:</span> <span class="value">${
							people.height
						} cm</span></li>
                      <li><span class="label">Mass:</span> <span class="value">${
							people.mass
						} kg</span></li>
                      <li><span class="label">Hair Color:</span> <span class="value">${
							people.hair_color
						}</span></li>
                      <li><span class="label">Skin Color:</span> <span class="value">${
							people.skin_color
						}</span></li>
                      <li><span class="label">Eye Color:</span> <span class="value">${
							people.eye_color
						}</span></li>
                  </ul>

                  <h3 class="detail__section-title">Personal Information</h3>
                  <ul class="detail__list">
                      <li><span class="label">Birth Year:</span> <span class="value">${
							people.birth_year
						}</span></li>
                      <li><span class="label">Gender:</span> <span class="value">${
							people.gender
						}</span></li>
                      ${
							homeworld
								? `<li><span class="label">Homeworld:</span> <span class="value">${homeworld}</span></li>`
								: ""
						}

                  </ul>
              </section>

              <section class="detail__section">
                  ${
						people?.films?.length
							? ` <h3 class="detail__section-title">Films</h3>
                  <ul id="films" class="detail__relations"></ul>`
							: ""
					}
                  ${
						people?.vehicles?.length
							? ` <h3 class="detail__section-title">Vehicles</h3>
                  <ul id="vehicles" class="detail__relations"></ul>`
							: ""
					}

                  ${
						people?.starships?.length
							? ` <h3 class="detail__section-title">Starships</h3>
                  <ul id="starships" class="detail__relations"></ul>`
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

customElements.define("people-detail", PeopleDetail);
