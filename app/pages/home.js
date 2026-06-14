import { CATEGORIES_CARDS } from "../constants.js";

export const Home = async () => {
	const section = document.createElement("section");
	section.classList.add("home");
	section.innerHTML = `
    <article class="home__overview">
        <div class="star-icon">⭐</div>
        <h1 class="home__title"> Welcome to the Star Wars Database</h1>
        <p class="home__subtitle">Explore the vast universe of Star Wars through comprehensive data from across the
            galaxy.
            Discover characters, planets, species, vehicles, starships, and the epic films that brought them all to
            life.
        </p>
        <div class="home__powered">🛰️ Powered by <a href="https://swapi.py4e.com/" target="_blank">SWAPI</a></div>
    </article>

    <article class="home__categories">
        <h2 class="home__categories-title">Explore Categories</h2>
        <p class="home__categories-subtitle">Choose a category to begin your journey</p>
        <div class="home__categories-cards">
            ${CATEGORIES_CARDS.map(
				(card) => `
            <a href="${card.link}" class="home__category-card">
                <div class="home__category-icon">${card.icon}</div>
                <div class="home__category-title">${card.title}</div>
                <div class="home__category-description">${card.description}</div>
            </a>
            `
			).join("")}
        </div>
    </article>
  `;

	return section;
};
