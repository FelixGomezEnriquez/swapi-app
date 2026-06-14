export const Error = () => {
  const html = document.createElement("section");
  html.innerHTML = `
       <h2>404 - Página no encontrada</h2>
       <a href='#/'>Volver a la pantalla principal</a>
   `;
  return html;
};
