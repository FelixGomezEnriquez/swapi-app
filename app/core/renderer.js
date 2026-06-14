import { Header } from "../components/ui/header.js";
import { Spinner } from "../components/ui/spinner.js";

const renderComponent = async (component, params = {}) => {
	const app = document.getElementById("app");
	const appHeader = document.getElementById("header");
	const headerSection = await Header();
	app.innerHTML = Spinner();
	const result = component(params);

	const node = result instanceof Promise ? await result : result;
	app.innerHTML = "";
	appHeader.innerHTML = "";

	appHeader.appendChild(headerSection);
	app.appendChild(node);
	node.classList.add("fade-in-up");
};

export { renderComponent };
