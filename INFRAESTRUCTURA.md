# Infraestructura web de Danubio

## Arquitectura objetivo

Codex en cada computador → repositorio privado en GitHub → carpeta de publicación revisada → Firebase Hosting → `danubio-geociencias.com` tras registrar el dominio y verificarlo en Firebase.

| Componente | Decisión |
| --- | --- |
| DNS | Squarespace administra `danubiogeociencias.com`, sin guion. `danubio-geociencias.com`, con guion, es el dominio seleccionado para la web y su registro queda pendiente. El dominio raíz será la URL canónica. |
| Correo | Google Workspace conserva el dominio sin guion. El formulario prepara un borrador dirigido a `cbasic@danubiogeociencias.com`. |
| Origen del código | `naitsirCsineD/danubio-geoscientia`. Mantener la publicación vigente durante la transición y cambiar la visibilidad después de comprobar Firebase. |
| Hospedaje | Firebase Hosting en el proyecto y sitio `danubio-geociencias`. Se comprobó que no hay cuenta de facturación vinculada. |
| Desarrollo | Usar una copia Git en un disco local de cada computador. Este equipo usa `C:/Users/Denis/source/repos/danubio-geoscientia`. Las carpetas sincronizadas quedan para respaldos ajenos al flujo de Git. |
| Cambios | Vista previa y aprobación antes de promover una versión. Publicación manual al inicio. GitHub Actions queda sujeto a autorización. |

Firebase Hosting permite mantener el código privado y servir públicamente solo los archivos del sitio. El proyecto opera sin facturación vinculada y está sujeto a los límites del plan Spark. [Firebase Hosting](https://firebase.google.com/docs/hosting) · [Cuotas y precios](https://firebase.google.com/docs/hosting/usage-quotas-pricing).

## Límite de publicación

`firebase.json` sirve únicamente `dist/`. `npm run build` ejecuta `scripts/preparar-hosting.mjs` y copia la portada, 404, el CSS, JavaScript y JSON públicos, los perfiles declarados en `data/team.json` y los recursos de imagen autorizados. Si la carpeta de salida contiene un archivo o enlace ajeno a la lista, la compilación se detiene. El build conserva los archivos originales. El gancho `predeploy` vuelve a ejecutar la comprobación al publicar con Firebase CLI.

Los encabezados configurados limitan orígenes en el navegador, impiden que terceros enmarquen el sitio, desactivan la interpretación ambigua del tipo de archivo y requieren revalidar la caché. Las rutas HTML conservan sus nombres. `/index.thml` redirige a la portada y las rutas inexistentes responden con 404.

El paquete sirve datos de presentación ya publicados. Revisar las nuevas entradas de `data/team.json`, fotografías y cualquier otro archivo antes de su incorporación. Una vista previa temporal también es pública para quien conozca su enlace. [Configuración de Hosting](https://firebase.google.com/docs/hosting/full-config) · [Pruebas y vistas previas](https://firebase.google.com/docs/hosting/test-preview-deploy).

## GitHub y credenciales

La versión que se aprueba debe quedar asociada a un commit. Una futura automatización puede generar vistas previas de pull requests y reservar producción para un disparo manual por una persona autorizada. Comprobar las protecciones disponibles en el plan de GitHub antes de configurar aprobadores o asumir que un entorno privado puede imponer aprobación. Guardar claves, si fueran necesarias, en GitHub Secrets y acotar los permisos a Hosting. Evitar el asistente de integración hasta que se autorice la creación de credenciales y workflows. [GitHub Actions para Firebase Hosting](https://firebase.google.com/docs/hosting/github-integration) · [Protecciones de entornos de GitHub](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).

La visibilidad privada protege el acceso futuro al repositorio. Las copias descargadas durante la etapa pública pueden seguir existiendo. Verificar la disponibilidad de GitHub Pages antes del cambio de visibilidad y retirar ese respaldo solo una vez aprobado el corte. [Fuentes de publicación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Conocimiento empresarial y escalabilidad

`danubio-knowledge` se mantiene en su repositorio separado. Copiar allí el resumen de arquitectura, el identificador autorizado del proyecto y el procedimiento de recuperación cuando se confirme la ubicación con acceso. El repositorio web contiene configuración de publicación y documentación técnica sin credenciales ni información empresarial reservada.

`gestion`, `clientes`, `apps` y `recursos` quedan reservados para una etapa futura. Los servicios privados futuros requieren autenticación y controles de autorización para sus APIs y datos. El sitio corporativo conserva su alcance estático.
