# Migración web de Danubio

## Diagnóstico inicial

Verificado el 7 de diciembre de 2026 en la copia operativa `C:/Users/Denis/source/repos/danubio-geoscientia`.

| Área | Estado inicial | Implicación |
| --- | --- | --- |
| Código | `naitsirCsineD/danubio-geoscientia`, repositorio público, rama `main`, revisión `473eaff` | GitHub Pages sigue sirviendo el sitio vigente mientras se prepara la migración. |
| Aplicación | HTML, CSS, JavaScript y JSON estáticos. Portada y cuatro páginas individuales en español e inglés. | El alojamiento estático es suficiente. No se requieren compiladores de interfaz, base de datos ni funciones en la nube. |
| Dominio existente | `danubiogeociencias.com` y `www.danubiogeociencias.com` devuelven HTTPS 200 con título «Próximamente». | El dominio sin guion conserva Google Workspace. |
| DNS y correo | NS de Squarespace y MX de Google Workspace. Se observaron SPF en el dominio y TXT en el selector DKIM `google`. | El cambio se limita a los registros web que indique Firebase. |
| Herramientas | Node.js 24.14.0, npm 11.9.0 y Git 2.50.1.windows.1. Firebase CLI 15.38.1 instalado durante la preparación. | La construcción y las pruebas locales pueden reproducirse en Windows. |
| Firebase | No había configuración del proyecto en el repositorio ni sesión de Firebase CLI en este equipo. | La existencia y el plan de un proyecto de Danubio se verifican con la cuenta corporativa. |
| Contacto | `data/company.json` tiene el campo `email` vacío. El formulario local valida campos y muestra el aviso previsto. | Confirmar la dirección pública de destino y probar el flujo real antes de producción. |
| Confidencialidad | Revisión de nombres de archivos y patrones de secretos en 21 commits accesibles. Sin coincidencias para los patrones consultados. | Esta comprobación es acotada. La lista explícita de publicación evita copiar el historial, documentos y archivos auxiliares. |

Referencias de partida. [Repositorio del sitio](https://github.com/naitsirCsineD/danubio-geoscientia) · [Sitio vigente en GitHub Pages](https://naitsircsined.github.io/danubio-geoscientia/) · [Dominio oficial](https://danubiogeociencias.com/).

## Plan de ejecución

| Fase | Resultado | Estado |
| --- | --- | --- |
| 1. Diagnóstico | Revisión de Git, dependencias, sitio vigente, DNS público y exposición de datos. | Realizado. |
| 2. Entorno | Firebase CLI instalado y build local reproducible. | Realizado en el equipo operativo. Falta validar el segundo computador. |
| 3. Hosting | Configuración local, carpeta aislada `dist/`, encabezados, redirect legado y 404. | Activado en `danubio-geociencias`. Facturación desactivada y sin cuenta de facturación asociada. |
| 4. Vista previa | Emulador local, vista previa temporal en Firebase y revisión del usuario. | Vista previa aprobada por el titular. |
| 5. Dominio | Conectar `danubiogeociencias.com` y redirigir `www` al dominio raíz. | Configurado en Firebase. Acceso, respaldo completo y cambios web en Squarespace pendientes. |
| 6. Código privado | Publicar Firebase, verificar el dominio, decidir la retirada de GitHub Pages y cambiar la visibilidad del código. | Pendiente de aprobación del corte. La automatización requiere autorización específica. |
| 7. Seguridad y recuperación | Revisar archivos servidos, validar el correo, probar recuperación y guardar evidencia. | Pruebas locales disponibles. Aceptación de producción pendiente. |

## Pruebas ejecutadas

- Compilación de 12 archivos públicos y prueba negativa con un archivo temporal fuera de la lista. El empaquetado lo rechazó.
- Emulador de Firebase Hosting en Windows. Se comprobó el juego de encabezados, la revalidación de caché, la redirección del nombre legado y el código HTTP 404 para archivos inexistentes o excluidos.
- Se validaron 137 referencias internas en seis HTML, incluidas las anclas del catálogo. En Edge se probaron escritorio y móvil, ambos idiomas, la navegación del equipo y los perfiles, los marcadores de fotos y el formulario de contacto. La prueba de entrega real de correo queda pendiente de una dirección corporativa confirmada.
- La vista previa remota respondió por HTTPS y sirvió los 12 archivos del paquete exacto. Se verificaron los perfiles, encabezados, redirección legada y 404 para rutas inexistentes y archivos excluidos. Queda pendiente HTTPS del dominio corporativo tras el corte.

## Cierre de la migración

Registrar el ID de proyecto, sitio y versión de Hosting aprobados, la URL temporal revisada, el commit desplegado y la fecha de corte. Validar HTTPS para el dominio raíz y la redirección de `www`. Pedir al usuario que confirme envío y recepción de correo. Verificar la visibilidad privada del código, la actualización desde el segundo computador y que el plan siga dentro del alcance económico autorizado. Conservar una versión y un respaldo DNS aptos para recuperación.

El usuario aprobó la vista previa de Firebase y luego confirmó `cbasic@danubiogeociencias.com` como correo de consultas. La versión con ese correo está publicada y verificada en el [canal definitivo de Firebase](https://danubio-geociencias.web.app/). La prueba local confirmó el destinatario y la composición del borrador en español e inglés. El visitante envía la consulta desde su aplicación de correo.

El titular confirmó usar el dominio actual sin guion. El acceso a su zona DNS en Squarespace y el respaldo completo son las dependencias para el corte. Ver [Configuración DNS](CONFIGURACION_DNS.md).

[Infraestructura](INFRAESTRUCTURA.md) · [DNS y reversión](CONFIGURACION_DNS.md) · [Publicación y recuperación](PROCEDIMIENTO_PUBLICACION.md)
