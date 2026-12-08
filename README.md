# Danubio Geociencias — Website v0.1.0

Sitio corporativo estático desarrollado con HTML5, CSS3 y JavaScript. Compatible con GitHub Pages y sin backend.

## Vista local

Sirva la raíz del repositorio por HTTP para que el navegador pueda cargar los archivos JSON de servicios, equipo y contacto.

Ejemplo con Python:

```powershell
py -3 -m http.server 8765 --bind 127.0.0.1
```

Luego abra `http://127.0.0.1:8765/`.

## Integración de la portada

| Archivo | Cambio |
| --- | --- |
| `index.html` | Portada a la altura de la pantalla, con la misma navegación del sitio. «Conocer Danubio» lleva a `#presentacion` en la misma página. `#inicio` lleva a la portada. |
| `css/styles.css` | Encuadre de la imagen, contraste del texto, transición al contenido corporativo, ajuste para la altura de la navegación fija y títulos legibles en pantallas estrechas. |
| `js/main.js` | Traducción del enlace de la portada en español e inglés. |
| `assets/images/lluta-*` | Encuadres de la misma imagen satelital en AVIF de 1600/2500 y 640/1000 píxeles de ancho, y respaldo JPEG. El navegador carga una sola versión. |

La portada muestra el [valle del Lluta, Chile](https://science.nasa.gov/earth/earth-observatory/lluta-river-chile-82296/). Imagen de Jesse Allen y Robert Simmon para NASA Earth Observatory, a partir de datos del instrumento ALI de EO-1 del 19 de julio de 2012. Los archivos locales son recortes y versiones comprimidas del GeoTIFF publicado en la página de la imagen. NASA Earth Science permite la [reutilización comercial de sus imágenes con crédito](https://science.nasa.gov/earth/faq/), salvo excepciones identificadas en la fuente.

## Publicación en GitHub Pages

1. Cree un repositorio en GitHub y suba el contenido.
2. Abra **Settings > Pages**.
3. En **Build and deployment**, seleccione **Deploy from a branch**.
4. Seleccione la rama principal y la carpeta raíz `/`.
5. Guarde. GitHub generará la URL pública del sitio.

Todas las rutas internas son relativas y no requieren configuración adicional.

## Actualización de contenidos

- Servicios: `data/services.json`
- Equipo profesional: `data/team.json`
- Datos corporativos y correo: `data/company.json`
- Textos generales bilingües: `js/main.js`
- Diseño: `css/styles.css`

Para incorporar equipo real, agregue perfiles validados a `data/team.json`. No publique nombres, credenciales o antecedentes no confirmados.

Para activar el correo, configure `email` con una dirección corporativa válida en `data/company.json`. La integración con un proveedor externo de formularios podrá implementarse posteriormente.

## Convenciones

- Idioma por defecto: español.
- Cambio funcional: español/inglés.
- Sin imágenes externas ni servicios de pago requeridos.
- Los gráficos de la presentación corporativa son abstractos.
- La información de NI 43-101 no declara certificación ni Qualified Persons sin validación.

## Limitaciones pendientes

- Incorporar razón social, misión, visión e historia validadas.
- Incorporar fotografías y perfiles profesionales validados.
- Configurar correo corporativo válido.
- Sustituir gráficos abstractos por fotografías o imágenes con licencias adecuadas.
- Incorporar opcionalmente servicio externo de formularios si se requiere confirmación de envío.
