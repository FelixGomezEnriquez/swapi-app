import { buildLink } from "./build-links.js";
/**
 * Render progresivo de listas relacionadas
 * @param {Array} arr - Array de URLs a renderizar
 * @param {HTMLElement} container - Contenedor donde se renderizará la lista
 * @param {string} entity - Tipo de entidad (films, people, etc.)
 * @param {string} prop - Propiedad a mostrar en la lista
 * @returns {void}
 */
export const renderListFromUrls = async ({ arr, container, entity, prop }) => {
	if (!container || !arr.length) return;

	const promises = arr.map((url) => buildLink({ url, entity, prop }));

	promises.forEach(async (promise) => {
		const result = await promise;
		if (!result) return;
		container.insertAdjacentHTML("beforeend", `<li>${result} 🔗</li>`);
	});
};
