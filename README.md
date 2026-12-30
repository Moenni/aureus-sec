# AureusSec

Sitio web estático de ciberseguridad para pequeñas empresas y startups, diseñado en paleta **negro obsidiana y oro satinado**.

## Funcionalidades
- **Catálogo filtrable de servicios** (`Startups SaaS`, `Pymes`, `Cumplimiento`) con modal de alcance detallado.
- **Autodiagnóstico rápido de seguridad** (6 controles) con puntaje dinámico, prioridades sugeridas y transferencia directa al formulario.
- **Planes transparentes** con selector de ciclo (`Mensual` / `Anual -15%`) y moneda (`USD` / `ARS ref.`).
- **Acordeón de preguntas frecuentes** accesible.
- **Pedidos por WhatsApp:** formulario validado que arma el mensaje estructurado con número de referencia y lo abre en WhatsApp (`https://wa.me/...`).

## Configurar tu número de WhatsApp
Editá el bloque `CONFIG` al inicio de [`app.js`](app.js):

```js
const CONFIG = {
  brandName: 'AureusSec',
  whatsappNumber: '5491112345678', // Formato internacional sin +, espacios ni guiones
  whatsappDisplay: '+54 9 11 1234-5678' // Opcional, texto visible en la sección Contacto
};
```

> Para celulares de **Argentina**, el formato es `549` + código de área sin `0` + número sin `15`.

## Estructura
- `index.html` — Estructura semántica y SEO.
- `styles.css` — Sistema de diseño en negro obsidiana y dorado satinado, responsive.
- `app.js` — Lógica interactiva (filtros, modal, diagnóstico, precios, FAQ y WhatsApp).
- `assets/` — Imágenes editoriales (`hero-vault.jpg`, `secops-studio.jpg`, `hardware-key.jpg`).

## Publicación
Este sitio es 100% estático (HTML, CSS y JS sin compilación). Podés publicarlo con **GitHub Pages** desde `Settings → Pages → Deploy from a branch (main / root)`.
