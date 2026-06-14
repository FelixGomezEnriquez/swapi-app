import { getEntity, getEntityListData } from "../api/api.js";
import { LIST_CSS } from "../styles/listStyles.js";
class EntityListElement extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this.entity = null;
		this.itemCard = null;
		this._data = null;
	}

	setEntity(entity) {
		this.entity = entity;
		if (this.isConnected) this.loadList();
	}

	setItemCard(itemCard) {
		this.itemCard = itemCard;
	}

	connectedCallback() {
		this.render();
		if (this.entity) this.loadList();
	}

	render() {
		this.shadowRoot.innerHTML = `
        <style>
            ${LIST_CSS}
        </style>
        <section class="entity-list">
            <div class="search-bar">
                <input type="text" placeholder="Search ${this.entity}..." id="search-input" />
                <button id="search-button">⌕</button>
            </div>
            <span id="element-counter"> </span>
            <article class="cards-container" id="cards-container">Loading...</article>
        </section>
    `;
		const searchButton = this.shadowRoot.querySelector("#search-button");
		const searchInput = this.shadowRoot.querySelector("#search-input");

		searchButton.addEventListener("click", async () => {
			const query = searchInput.value.toLowerCase();
			await this.search(query);
		});
	}

	checkIfNextPageIsAvailable() {
		return this._data && this._data.next;
	}
	async loadMore() {
		if (!this._data || !this._data.next) return;
		const seeMoreButton = this.shadowRoot.getElementById("see-more");
		try {
			const pageData = await getEntity(this._data.next);

			this._data.results = [
				...(this._data.results || []),
				...(pageData.results || []),
			];
			this._data.next = pageData.next || null;
			this.renderCards(this._data.results);

			if (!this._data.next && seeMoreButton && seeMoreButton.parentNode) {
				seeMoreButton.remove();
			}
		} catch (err) {
			this.showError(err);
		}
	}

	async loadList() {
		try {
			const listData = await getEntityListData({ entity: this.entity });
			this._data = listData;
			this.renderCards(listData.results || []);
			if (this.checkIfNextPageIsAvailable()) {
				const seeMoreButton = document.createElement("button");
				seeMoreButton.id = "see-more";
				seeMoreButton.textContent = "See More";
				seeMoreButton.addEventListener("click", async () => {
					await this.loadMore();
				});
				const sectionEntityList =
					this.shadowRoot.querySelector(".entity-list");
				sectionEntityList.appendChild(seeMoreButton);
			}
		} catch (err) {
			this.showError(err);
		}
	}

	renderCards(items) {
		if (!items || items.length === 0) {
			cardsContainer.innerHTML = "No results found.";
			return;
		}
		const elementCounter =
			this.shadowRoot.querySelector("#element-counter");
		const cardsContainer =
			this.shadowRoot.querySelector("#cards-container");

		const cards = items.map((el) => this.itemCard({ ...el })).join("");

		cardsContainer.innerHTML =
			cards.length > 0 ? cards : "No results found.";

		elementCounter.innerHTML = items.length
			? `Total results: ${items.length}`
			: 0;
	}

	async search(query) {
		try {
			const { results: newCards, next } = await getEntityListData({
				entity: this.entity,
				searchQuery: query,
			});
			if (!next) {
				const seeMoreButton =
					this.shadowRoot.getElementById("see-more");
				seeMoreButton.remove();
			}

			this.renderCards(newCards);
		} catch (err) {
			this.showError();
		}
	}

	showError() {
		const cardsContainer =
			this.shadowRoot.querySelector("#cards-container");
		cardsContainer.innerHTML = `<div role="alert"> Unexpected error, please try later 😊 </div>`;
	}
}

customElements.define("entity-list", EntityListElement);

export const EntityList = ({ entity, itemCard }) => {
	const el = document.createElement("entity-list");
	el.setEntity(entity);
	el.setItemCard(itemCard);
	return el;
};
