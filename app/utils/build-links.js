import { getEntity } from "../api/api.js";
import { getIdFromUrl } from "../components/helpers.js";

/**
 * Construye un enlace HTML para una entidad dada.
 * @param {string} url - La URL de la entidad.
 * @param {string} entity - El tipo de entidad (films, people, etc.).
 * @param {string} prop - La propiedad a mostrar en el enlace.
 * @returns {Promise<string>} - Un enlace HTML como cadena.
 */
export const buildLink = async ({ url, entity, prop }) => {
  try {
    if (!url || !entity || !prop) return "";
    const data = await getEntity(url);
    const id = getIdFromUrl(url);

    return `<a href='#/${entity}/${id}'>${data[prop]}</a>`;
  } catch (err) {
    console.error("Error buildLinks:", err);

    return "";
  }
};
