import { SWAPI_ENDPOINT } from "../constants.js";

/**
 *
 * Esta función permite probar la aplicación bajo escenarios de latencia o fallo sin depender
 * del backend. Introduce de forma controlada retrasos y errores aleatorios antes de ejecutar
 * la promesa del servicio real, y centraliza el manejo básico de errores.
 *
 * @param {Promise} servicePromise - Promesa que representa la llamada real al servicio (por ejemplo, fetch()).
 * @param {number} failProbability - Probabilidad (0–1) de que la llamada falle de forma aleatoria.
 * @param {number} delayProbability - Probabilidad (0–1) de introducir un retraso artificial.
 * @param {number} delayMs - Duración del retraso simulado, en milisegundos.
 * @returns {Promise} - Resultado de la promesa del servicio si no falla.
 * @throws {Error} - Lanza un error si ocurre un fallo simulado o si la promesa original falla.
 */
const callServices = async (
	servicePromise,
	{ failProbability = 0.05, delayProbability = 0.1, delayMs = 1000 } = {}
) => {
	if (Math.random() < delayProbability) {
		await new Promise((resolve) => setTimeout(resolve, delayMs));
	}

	if (Math.random() < failProbability) {
		throw new Error("Random failure");
	}

	try {
		const result = await servicePromise;
		return result;
	} catch (err) {
		console.error("Service error:", err);
		throw err;
	}
};

const getEntity = (url) => {
	return callServices(fetch(url).then((res) => res.json()));
};

const getEntityListData = ({ entity, searchQuery = "" }) => {
	const baseUrl = `${SWAPI_ENDPOINT}${entity}`;
	const url = searchQuery
		? `${baseUrl}?search=${encodeURIComponent(searchQuery)}`
		: baseUrl;

	return callServices(fetch(url).then((res) => res.json()));
};

const getEntityDetailData = ({ id, entity }) => {
	return callServices(
		fetch(`${SWAPI_ENDPOINT}${entity}/${id}`).then((res) => res.json())
	);
};

export { getEntityListData, getEntityDetailData, getEntity };
