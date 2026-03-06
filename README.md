# 🎨 Color Generator & Hex Copier

Una aplicación web sencilla y elegante para generar colores aleatorios en formato hexadecimal y copiarlos al portapapeles con un solo clic. Ideal para diseñadores y desarrolladores que buscan inspiración rápida de paletas de colores.

## ✨ Características

* **Generación Instantánea:** Crea colores aleatorios únicos utilizando lógica de base 16 (Hex).
* **Visualización en Tiempo Real:** El fondo de la página se actualiza automáticamente al generar un nuevo color.
* **Copiado Inteligente:** Utiliza la **Clipboard API** nativa de JavaScript para una experiencia de usuario fluida.
* **Feedback Visual:** El botón de copiado cambia su estado temporalmente para confirmar la acción.
* **Diseño Limpio:** Código modular y fácil de mantener.

## 🚀 Tecnologías Utilizadas

* **HTML5:** Estructura semántica.
* **CSS3:** Estilizado y transiciones de color.
* **JavaScript (ES6+):** * Manipulación del DOM.
* Funciones asíncronas (`async/await`).
* `Navigator.clipboard` para manejo de portapapeles.



## 🛠️ Instalación y Uso

1. Clona este repositorio o descarga los archivos.
2. Asegúrate de que tu archivo HTML tenga los siguientes IDs para que el script funcione correctamente:
* `#gen-btn`: Botón para generar el color.
* `#hex-code`: Elemento de texto donde se muestra el código.
* `#copy-btn`: Botón para copiar al portapapeles.


3. Abre el archivo `index.html` en tu navegador.

## 📖 Explicación del Código Core

La lógica principal reside en la función `generateColor`, que construye un string hexadecimal válido:

```javascript
function generateColor() {
  const hex = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color;
}

```

Para asegurar que el usuario sepa que el color se copió, implementamos un temporizador en la función de copiado:

```javascript
// El botón cambia a "Copiado!!!" y regresa a "Copiar" tras 1 segundo
setTimeout(() => copyColorBtn.textContent = 'Copiar', 1000);

```
