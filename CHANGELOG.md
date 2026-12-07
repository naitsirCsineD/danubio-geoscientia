# Changelog

## [Unreleased]

### Added

- Preparación de Firebase Hosting con una carpeta de publicación limitada a los archivos web, página 404 y encabezados de seguridad.
- Vista previa HTTPS del sitio en el canal temporal de Danubio, verificada contra el paquete de publicación.
- Correo corporativo operativo en el bloque de contacto y como destino de las solicitudes del formulario.
- Publicación verificada en el canal definitivo de Firebase Hosting.
- Configuración de `danubiogeociencias.com` y redirección de `www` en Firebase. Se registraron los valores DNS pendientes de aplicar en Squarespace.
- Tarjeta y perfil bilingüe de Raúl Madariaga, socio especializado en GIS, bases de datos geológicas y modelamiento geológico.
- Tarjeta bilingüe de Cristian Denis Basic Noguera en el equipo profesional y páginas individuales en español e inglés.
- Formación, trayectoria, especialidades, investigación, herramientas y propuesta de valor, con enlaces al catálogo y al contacto comercial de Danubio.
- Fotografía configurable en el campo `photo` de `data/team.json`, con iniciales CB de respaldo. El campo `linkedin` habilita el enlace al completarse con la URL validada.

### Changed

- La navegación entre el perfil, el equipo y los servicios conserva el idioma elegido.
- Los servicios especializados tienen enlaces directos compatibles con GitHub Pages.

### Fixed

- Los enlaces directos al equipo y a los servicios se ajustan después de cargar el contenido dinámico de la portada.
- Los dos perfiles tienen un acceso directo al inicio de «Equipo profesional», disponible durante la carga de las tarjetas y visible en pantallas estrechas.

## [0.1.0] - 2026-11-26
### Added
- Primera implementación navegable de Danubio Geoscientia.
- Arquitectura modular con HTML, CSS, JavaScript y datos JSON.
- Bilingüe español-inglés.
- Navegación adaptable y menú móvil.
- Nueve servicios especializados con detalles desplegables y cotización por selección.
- Flujo interactivo de gestión integral y consideraciones NI 43-101.
- Sección de tecnología, equipo modular y contacto.
- Generación de solicitud mediante `mailto` sin envío simulado.
- Archivos base para GitHub Pages y documentación de actualización.
