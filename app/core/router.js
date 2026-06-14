import { routes } from "./routes.js";
import { renderComponent } from "./renderer.js";
export const router = async () => {
  const hash = window.location.hash || "#/";
  const parts = hash.split("/");
  const entity = parts[1];

  const routeKey = parts.length === 3 ? `#/${entity}/:id` : hash;
  const route = routes[routeKey] || routes["*"];

  const params = route.getParams ? route.getParams(parts) : {};
  renderComponent(route.component, params);
};
