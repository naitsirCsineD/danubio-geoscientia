# Procedimiento de publicación y recuperación

## Configurar otro computador

Clonar el repositorio web en un disco local con Git. Instalar Node.js LTS compatible y Firebase CLI. Este computador usa Node.js 24.14.0 y Firebase CLI 15.38.1. Comandos para Windows.

```powershell
git --version
node --version
npm.cmd --version
npm.cmd install -g firebase-tools@15.38.1
firebase.cmd --version
firebase.cmd login
firebase.cmd projects:list
```

Autenticar con la cuenta corporativa autorizada. Tras identificar el proyecto, ejecutar `firebase.cmd use --add` si se desea guardar un alias local. `.firebaserc` queda ignorado para mantener la selección de cada computador fuera del repositorio. Especificar siempre `--project` en operaciones remotas. [Referencia de Firebase CLI](https://firebase.google.com/docs/cli).

## Preparar y probar en local

```powershell
npm.cmd run build
npm.cmd run preview
```

Abrir `http://127.0.0.1:5000/`. El comando de vista previa usa el proyecto de demostración `demo-danubio` y vuelve a construir `dist/`. Revisar la portada, «Equipo profesional», ambos perfiles en ambos idiomas, enlaces a servicios y contacto, imágenes o iniciales, comportamiento en móvil y la página 404. Si el build señala contenido no listado en `dist/`, preservar ese archivo fuera de la salida y volver a construir. Ante un cambio intencional en los perfiles publicados, regenerar la carpeta de salida sin conservar rutas antiguas. Evitar guardar archivos de trabajo dentro de `dist/`.

El contacto actual valida campos y prepara una solicitud mediante la aplicación local de correo cuando `email` está configurado en `data/company.json`. El titular confirmó `cbasic@danubiogeociencias.com`. Se probó la composición del borrador con el destinatario exacto en ambos idiomas. La entrega de correo corresponde a la aplicación desde la que se envíe.

## Vista previa remota

Registrar el commit que se revisará y comprobar que la copia esté limpia. Inspeccionar la lista y contenido de `dist/` antes de compartir la vista previa. La URL de canal temporal será visible para quien la reciba.

```powershell
git status --short
git rev-parse HEAD
$fbProject = Read-Host 'ID exacto del proyecto Danubio'
firebase.cmd hosting:sites:list --project $fbProject
npm.cmd run build
firebase.cmd hosting:channel:deploy revision-danubio --expires 7d --project $fbProject
```

Compartir la URL devuelta por Firebase y anotar el proyecto, sitio, canal, commit y fecha. Confirmar si el proyecto contiene otros sitios antes de seleccionar el destino. Si hay varios, vincular únicamente el sitio aprobado mediante un target de Hosting antes de desplegar y usar ese target en los comandos. [Canales de vista previa](https://firebase.google.com/docs/hosting/test-preview-deploy).

### Vista previa de Danubio

El 7 de diciembre de 2026 se generó el canal `revision-danubio` para el proyecto y sitio `danubio-geociencias`. La revisión corresponde al commit `867b64c` y a la versión de Hosting `530092b67e2dda4e`. Vence el 14 de diciembre de 2026 a las 20:28 en Chile continental. La publicación de producción requiere aprobación de esta versión. [Abrir la vista previa](https://danubio-geociencias--revision-danubio-7cbqbh4h.web.app/).

### Publicación definitiva en Firebase

El 7 de diciembre de 2026 se promovió la vista previa aprobada al canal definitivo. Después se integró el correo solicitado y se publicó la versión `0587ada88fde15a0`, correspondiente al commit `b9b3553`. Se verificaron los 12 archivos del paquete, el destinatario y la continuidad de los MX en el dominio sin guion. La versión previa `530092b67e2dda4e` queda registrada como punto de recuperación. [Sitio definitivo en Firebase](https://danubio-geociencias.web.app/).

## Publicar y ejecutar el corte

Después de la aprobación, usar el mismo commit revisado y comprobar el estado del proyecto. Publicar únicamente Hosting.

```powershell
git rev-parse HEAD
npm.cmd run build
firebase.cmd deploy --only hosting --project $fbProject
```

Verificar el resultado en la URL de producción devuelta por Firebase y registrar la versión previa y la nueva en Hosting. Una vez registrado el dominio elegido `danubio-geociencias.com`, aplicar el plan DNS de esa zona usando solo los datos de la consola y un respaldo exacto. El correo permanece en `danubiogeociencias.com`. Confirmar el dominio principal, HTTPS, redirección de `www`, la carta de servicios, ambos perfiles y correo. Cambiar la visibilidad del repositorio cuando la publicación nueva esté aceptada. [Configuración DNS](CONFIGURACION_DNS.md).

## Recuperar

- **Falla una compilación o una vista previa.** Conservar producción, corregir la revisión en Git y generar otro canal o revisión antes de aprobar.
- **Falla la publicación de contenido en Firebase.** Seleccionar la última versión estable en el historial de versiones de Hosting y revertirla. Comprobar en la URL pública que volvió el contenido correcto. Registrar y corregir el commit de origen para evitar republicar la falla.
- **Falla la conexión del dominio.** Restaurar los registros web desde el respaldo de Squarespace mediante el procedimiento DNS.
- **Falla el correo.** Revisar el estado del proveedor y comparar contra el respaldo. Solicitar confirmación antes de editar registros de correo.

[Historial y reversión de Firebase Hosting](https://firebase.google.com/docs/hosting/manage-hosting-resources#roll_back_a_release) · [DNS y reversión](CONFIGURACION_DNS.md).
