/**
 * Obtiene el ID de un recurso a partir de su URL.
 * @param {string} url - La URL del recurso.
 * @returns {string} - El ID extraído de la URL.
 */
export const getIdFromUrl = (url) => {
	const parts = url.split("/").filter(Boolean); // quita los vacíos
	const id = parts.at(-1);

	return id;
};
