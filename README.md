# Adicel S.A.S. — Sitio web corporativo

Este repositorio contiene el prototipo inicial del sitio web estático para Adicel S.A.S., una empresa colombiana de ingeniería eléctrica con sedes en Cali, Tumaco y Pasto.

## Estructura del proyecto

- `index.html` — Página principal (home).
- `nosotros.html` — Página de historia, misión, visión y equipo.
- `servicios.html` — Detalle de servicios y casos de uso.
- `proyectos.html` — Galería de proyectos filtrable.
- `noticias.html` — Blog y actualizaciones.
- `contacto.html` — Formulario expandido y mapa.
- `politica-tratamiento-datos.html` — Política de tratamiento de datos.
- `assets/css/custom.css` — Estilos personalizados y variables de color.
- `assets/js/main.js` — Comportamiento del menú móvil y animaciones.
- `assets/js/form.js` — Validación de formulario en cliente.
- Imágenes enlazadas desde Unsplash para despliegue sin recursos locales.
- `robots.txt` — Configuración básica para buscadores.
- `sitemap.xml` — Mapa del sitio.

## Cómo correrlo localmente

1. Abre una terminal en la carpeta `ADICEL-WEB`.
2. Instala un servidor estático ligero, por ejemplo:
   - `npm install -g serve`
3. Ejecuta el servidor:
   - `serve .`
4. Abre `http://localhost:3000` en el navegador.

También puedes abrir `index.html` directamente en el navegador para pruebas rápidas, aunque el servidor local es recomendado para enlaces y rutas.

## Despliegue

### Vercel
1. Conecta este repositorio en Vercel.
2. Selecciona la carpeta raíz del proyecto.
3. El despliegue no requiere build adicional: solo sirve contenido estático.

### Netlify
1. Conecta el repositorio en Netlify.
2. Configura el directorio de publicación como `/`.
3. Publica. No se requiere build.

## Tareas pendientes

- Imágenes placeholder reemplazadas por fotos reales de proyectos usando enlaces de Unsplash.
- Ajustar textos y datos oficiales: años de experiencia, número real de proyectos, NIT, certificaciones, testimonios.
- Integrar el formulario con un servicio real (Formspree, Getform, Netlify Forms, etc.).
- Agregar el mapa de Google en `contacto.html`.
- Verificar accesibilidad completa y performance en Lighthouse.
- Configurar dominio propio y SSL en Vercel o Netlify.

## Notas técnicas

- Uso Tailwind CSS mediante CDN para prototipo inicial.
- Iconos con Lucide Icons.
- Animaciones de scroll con AOS.
- JavaScript vanilla para menú móvil, scroll suave y validación de formulario.
- Diseño responsive mobile-first.
