import { DETAIL_CSS } from "../styles/detailStyles.js";
import { buildLink } from "../utils/build-links.js";
import { renderListFromUrls } from "../utils/render-list-from-urls.js";

class SpeciesDetail extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._data = null;
	}
	set data(specie) {
		this._data = specie;
		this.render();
	}

	renderLists() {
		const { films, people } = this._data;
		renderListFromUrls({
			arr: films,
			container: this.shadowRoot.getElementById("films"),
			entity: "films",
			prop: "title",
		});
		renderListFromUrls({
			arr: people,
			container: this.shadowRoot.getElementById("people"),
			entity: "people",
			prop: "name",
		});
	}

	async render() {
		if (!this._data) return;

		const specie = this._data;
		const homeworld = await buildLink({
			url: specie.homeworld,
			entity: ENTITIES.planets,
			prop: "name",
		});

		this.shadowRoot.innerHTML = `
        <style>
            ${DETAIL_CSS}
        </style>
        <div class="detail">
            <header class="detail__header">
                <h2 class="detail__title">${specie.name}</h2>
            </header>
            <div class="detail__grid">
                <section class="detail__section">
                    <h3 class="detail__section-title">Physical Traits</h3>
                    <ul class="detail__list">
                        <li><span class="label">Clasification:</span> <span class="value">${
							specie.classification
						} </span></li>
                        <li><span class="label">Designation:</span> <span class="value">${
							specie.designation
						} </span></li>
                        <li><span class="label">Average Height:</span> <span class="value">${
							specie.average_height
						} </span></li>
                        <li><span class="label">Hair Colors:</span> <span class="value">${
							specie.hair_colors
						}</span></li>
                        <li><span class="label">Skin Colors:</span> <span class="value">${
							specie.skin_colors
						}</span></li>
                        <li><span class="label">Eye Colors:</span> <span class="value">${
							specie.eye_colors
						}</span></li>
                    </ul>

                    <h3 class="detail__section-title">Cultural Information</h3>
                    <ul class="detail__list">
                        <li><span class="label">Language:</span> <span class="value">${
							specie.language
						}</span></li>
                        <li><span class="label">Average lifespan:</span> <span class="value">${
							specie.average_lifespan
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
						specie?.films?.length
							? ` <h3 class="detail__section-title">Films</h3>
                    <ul id="films" class="detail__relations"></ul>`
							: ""
					}

                    ${
						specie?.people?.length
							? ` <h3 class="detail__section-title">Know People</h3>
                    <ul id="people" class="detail__relations"></ul>`
							: ""
					}
                </section>
            </div>
        </div>
        <div>
    `;

		// Render progresivo de listas
		this.renderLists();
	}
}

customElements.define("species-detail", SpeciesDetail);
