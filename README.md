# SWAPI App 🚀

Este proyecto es una app sencilla construida con JavaScript nativo usando Web Components. No es un framework, ni pretende serlo. La idea aquí era justo lo contrario: entender cómo se comporta la web “por debajo” sin depender de React, Vue o cualquier otra librería.

---

# ▶️ Cómo ejecutar el proyecto

La única “dependencia” de este proyecto es un servidor estático muy simple:

```bash
npx serve
```
Con eso ya puedes arrancar el proyecto en local.

No hay build step, no hay bundlers, no hay nada más.

---

# 🧠 Por qué existe este proyecto

Este proyecto lo hice como ejercicio para mí mismo.

Quería comprobar si realmente era capaz de:

- Construir una UI completa sin frameworks
- Entender bien Web Components (Custom Elements + Shadow DOM)
- Manejar estado y renderizado con JavaScript puro
- Consumir una API real sin abstraerlo todo con librerías
- Organizar un proyecto frontend sin que se vuelva un caos

En resumen:

> demostrarme a mí mismo que entiendo cómo funciona el frontend sin capas encima.

---

# 🌌 Qué es esta app

La app consume la API pública de Star Wars (SWAPI) y muestra información sobre:

- personajes
- planetas
- naves
- especies
- vehículos
- películas

No hay nada más complejo que eso a nivel funcional. El foco no está en la funcionalidad, sino en **cómo está construido**.

---

# 🧱 Arquitectura del proyecto

No he usado ninguna arquitectura “de framework” porque precisamente quería evitar eso.

La estructura se basa en separar responsabilidades de forma bastante simple:

## 📦 Components (Web Components)

Aquí es donde vive la UI.

Cada componente es un Web Component independiente, con:

- su propio HTML
- su propio CSS encapsulado (Shadow DOM)
- su lógica interna

La idea es que cada pieza de UI sea autónoma.

Ejemplo mental:
- un componente de lista
- un componente de detalle
- un componente de card

Cada uno se encarga de sí mismo sin depender del resto.

---

## 🔌 Services (API layer)

Aquí está toda la lógica de comunicación con SWAPI.

La idea es clara:
> la UI no debería saber cómo se hace un fetch

Este módulo se encarga de:
- hacer las peticiones
- transformar datos si hace falta
- devolver resultados limpios a los componentes

---

## 🧭 Views (composición)

Las vistas son básicamente “pantallas”.

No son inteligentes, solo:
- colocan componentes
- conectan datos
- organizan la UI

Pienso en esto como el “pegamento” de la app.

---

## 🧰 Utils

Funciones pequeñas reutilizables.

Nada especial, pero ayuda a no repetir lógica por todos lados.

---

# ⚙️ Web Components

Este proyecto gira alrededor de Web Components:

- Custom Elements para crear tags propios
- Shadow DOM para encapsular estilos y evitar conflictos
- Reutilización real de componentes sin frameworks

La idea era entender bien esto porque, aunque hoy casi todo el mundo usa React, al final React está resolviendo exactamente esto por debajo.

---

# 🔄 Flujo de la app

El flujo mental es bastante simple:

1. Se carga la app
2. Las vistas montan los componentes
3. Los componentes piden datos al service
4. El service consulta SWAPI
5. Los datos vuelven al componente
6. El componente renderiza la UI

Sin magia. Todo bastante directo.

---

# 🎯 Qué quería conseguir con este proyecto

La idea de este proyecto no era construir algo complejo ni especialmente grande.

Simplemente quería practicar JavaScript nativo y entender mejor cómo funcionan las cosas sin depender de frameworks.

En concreto:

- trabajar con Web Components de forma real
- manejar el DOM sin abstraerlo todo
- consumir una API y renderizar datos
- organizar una app frontend sin React ni similares

---

# ⚙️ Decisiones del proyecto

He evitado usar frameworks o librerías externas a propósito.

No por una cuestión ideológica, sino porque el objetivo era precisamente trabajar “a pelo” con JavaScript.

Por eso:

- no hay React / Vue / Angular
- no hay state managers
- no hay routing avanzado
- no hay tooling complejo

La idea era mantenerlo lo más directo posible para poder ver bien qué estaba pasando en cada parte.

---

# 🚧 Posibles mejoras

Si esto se convirtiera en algo más grande, seguramente habría que añadir cosas como:

- routing entre vistas
- caché de peticiones
- gestión de estado más estructurada
- lazy loading de componentes
- mejor organización visual / UI system
- tests

Ahora mismo no están porque no eran el foco del proyecto.

---

# 🧠 Lo que me ha servido este proyecto

Más que el resultado final, este proyecto me ha servido para:

- entender mejor el DOM y su comportamiento
- ver cómo se construyen componentes sin frameworks
- practicar separación de lógica en frontend
- entender qué resuelven realmente herramientas como React
- organizar una app pequeña sin que se vuelva caótica

---

# 📌 Nota final

Es un proyecto bastante simple.

La idea era aprender y practicar, no construir algo grande o productivo.
