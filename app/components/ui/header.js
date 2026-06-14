export const Header = async () => {
	const html = document.createElement("div");
	html.classList.add("header-container");
	html.innerHTML = `
      <h1 class="logo">STAR WARS</h1>
      <nav class="nav">
          <ul>
              <li><a href="#/">Home</a></li>
              <li><a href="#/people">People</a></li>
              <li><a href="#/films">Films</a></li>
              <li><a href="#/planets">Planets</a></li>
              <li><a href="#/starships">Starships</a></li>
              <li><a href="#/vehicles">Vehicles</a></li>
              <li><a href="#/species">Species</a></li>
          </ul>
      </nav>
   `;
	const navLinks = html.querySelectorAll("nav ul li a");
	const currentHash = window.location.hash || "#/";

	navLinks.forEach((link) => {
		link.classList.toggle(
			"active",
			link.getAttribute("href") === currentHash
		);
	});

	return html;
};
