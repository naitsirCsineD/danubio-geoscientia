# Configuración DNS del sitio corporativo

## Dominio elegido para la web

El titular confirmó el uso de **danubiogeociencias.com**, el dominio vigente administrado en Squarespace. El sitio en producción está publicado en el [canal definitivo de Firebase](https://danubio-geociencias.web.app/). Firebase Hosting tiene configurados el dominio raíz y la redirección de **www.danubiogeociencias.com** hacia el dominio principal. Los cambios en Squarespace quedan pendientes hasta obtener el respaldo de la zona y aplicar el corte web.

Google Workspace se mantiene en la misma zona. El formulario prepara solicitudes para `cbasic@danubiogeociencias.com`.

## Estado observado del dominio existente

Consulta de DNS público realizada el 7 de diciembre de 2026. Los TTL de esta tabla son observados, en segundos. La tabla sirve de referencia para el diagnóstico.

| Tipo | Host | Valor observado | TTL | Acción prevista | Justificación |
| --- | --- | --- | --- | --- | --- |
| NS | `@` | `nse1.squarespacedns.com.`, `nse2.squarespacedns.com.`, `nse3.squarespacedns.com.`, `nse4.squarespacedns.com.` | 21600 | Conservar | Mantiene Squarespace como operador DNS. |
| A | `@` | `198.185.159.144`, `198.185.159.145`, `198.49.23.144`, `198.49.23.145` | 14400 | Conservar hasta el corte. Sustituir solo si Firebase indica esos registros como incompatibles. | Sirven la página actual de Squarespace. |
| CNAME | `www` | `ext-sq.squarespace.com.` | 14400 | Conservar hasta el corte. Sustituir solo de acuerdo con Firebase. | Sirve la versión actual de `www`. |
| MX | `@` | `1 smtp.google.com.` | 3600 | Conservar | Enrutamiento de correo de Google Workspace. |
| TXT | `@` | SPF observado. Confirmar otros TXT en el panel. | 3600 observado para SPF | Conservar | Autenticación de correo y verificaciones existentes. |
| TXT | `google._domainkey` | TXT observado. Valor omitido en esta documentación. | 3600 | Conservar el selector observado y los demás DKIM existentes | Firma de correo. |
| TXT | `_dmarc` | Sin respuesta de registro publicado en la consulta. | — | Verificar en el panel y conservar cualquier configuración existente | Área de correo excluida del cambio web. |
| AAAA / CAA | `@` | Sin registro observado para estos tipos. | — | Verificar y conservar, salvo requisito exacto de Firebase y aprobación | Evita cambios de encaminamiento o certificados por inferencia. |

Fuente de observación. [DNS público del dominio](https://dns.google/resolve?name=danubiogeociencias.com&type=A) · [Panel de Squarespace](https://account.squarespace.com/domains).

## Registros solicitados por Firebase

La API de Hosting indicó estos cambios para el sitio `danubio-geociencias`. Al momento de la consulta, la propiedad y el encaminamiento estaban pendientes y el certificado en validación.

| Tipo | Host en Squarespace | Valor | TTL en segundos | Acción requerida | Justificación |
| --- | --- | --- | --- | --- | --- |
| TXT | `@` | `hosting-site=danubio-geociencias` | 3600 propuesto | Agregar como TXT separado | Verifica la propiedad ante Firebase Hosting. |
| A | `@` | `199.36.158.100` | 3600 propuesto | Agregar durante el corte | Dirige el dominio raíz a Firebase. |
| A | `@` | `198.185.159.144`, `198.185.159.145`, `198.49.23.144`, `198.49.23.145` | 14400 observado | Retirar los cuatro registros web durante el corte | Retira el encaminamiento web anterior de Squarespace. |
| CNAME | `www` | `danubio-geociencias.web.app` | 3600 propuesto | Cambiar el valor de la entrada existente durante el corte | Firebase redirige `www` con HTTPS al dominio raíz. |
| CNAME | `www` | `ext-sq.squarespace.com.` | 14400 observado | Valor que se reemplaza en el corte | Permite restaurar la configuración web anterior. |

Mantener los registros de correo, verificaciones de Google y servidores de nombres. Firebase mostró el SPF existente como registro que se conserva. Si Squarespace agrupa registros, verificar su contenido antes de retirar cualquier preajuste y limitar el cambio a las filas web. [Conexión de un dominio a Firebase Hosting](https://firebase.google.com/docs/hosting/custom-domain).

## Respaldo y reversión

1. Antes de editar, obtener una exportación si el panel la permite o capturas legibles de toda la zona, incluidos registros ocultos en preajustes. Guardarlas en el repositorio empresarial privado o en una carpeta con acceso controlado. Registrar tipo, host, valor exacto, prioridad, TTL y fecha. La observación DNS pública anterior es parcial.
2. Con la vista previa y el corte aprobados, aplicar únicamente el conjunto de filas web acordado. Mantener la publicación anterior disponible mientras se comprueba el estado de conexión en Firebase.
3. Verificar DNS desde más de un resolvedor, HTTPS, portada, perfiles, el destino de la redirección `www` y envío y recepción de correo de prueba con la colaboración del titular.
4. Si el cambio web falla, restaurar desde el respaldo los registros web que se sustituyeron y retirar solo las adiciones de encaminamiento de la misma intervención. Conservar las verificaciones necesarias si se reintentará el corte. Comprobar que el dominio vuelve a la página anterior y registrar la propagación esperada según TTL.
5. Ante un problema de correo, comparar el respaldo con la zona activa y preservar la evidencia. Cualquier intervención en registros protegidos requiere autorización expresa.
