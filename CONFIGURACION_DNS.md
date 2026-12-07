# Configuración DNS del sitio corporativo

## Dominio elegido para la web

El titular confirmó **danubio-geociencias.com**, con guion, y su variante **www.danubio-geociencias.com** para el sitio. La consulta del 7 de diciembre de 2026 devolvió RDAP 404 en el registro `.com` y DNS NXDOMAIN para el dominio raíz. Antes del corte hace falta registrar el dominio y acceder a su zona DNS. [Consulta del registro .com](https://rdap.verisign.com/com/v1/domain/danubio-geociencias.com) · [Referencia RDAP de Verisign](https://www.verisign.com/news-insights/registration-data-access-protocol/help/).

El correo de consultas, `cbasic@danubiogeociencias.com`, permanece en el dominio existente **sin guion**. Su zona se documenta a continuación como referencia y se mantiene independiente de la nueva web.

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

## Registros de Firebase pendientes de obtener

Tras registrar el dominio con guion, abrir **Hosting → Añadir dominio personalizado** en el sitio Firebase ya validado. Usar `danubio-geociencias.com` como principal y, al añadir `www.danubio-geociencias.com`, seleccionar la opción de redirigir al dominio raíz. Para una migración con tráfico existente, comprobar si el asistente ofrece el flujo avanzado para validar el dominio y aprovisionar el certificado antes del cambio de tráfico. [Conectar un dominio personalizado en Firebase](https://firebase.google.com/docs/hosting/custom-domain).

| Tipo | Host | Valor | TTL | Acción requerida | Justificación |
| --- | --- | --- | --- | --- | --- |
| Tipo de verificación de Firebase | Host literal de la consola | Pendiente de la consola del proyecto | TTL sugerido por la consola o valor del panel | Agregar, si el asistente lo solicita | Verificar control del dominio o emitir el certificado. |
| Tipo de encaminamiento de Firebase para el raíz | Host literal mostrado para `@` | Pendiente de la consola del proyecto | Valor confirmado antes del corte | Agregar o modificar los registros web que indique Firebase | Publicar el dominio principal. |
| Tipo de encaminamiento de Firebase para `www` | Host literal mostrado para `www` | Pendiente de la consola del proyecto | Valor confirmado antes del corte | Agregar o modificar los registros web que indique Firebase | Enviar `www` a la redirección canónica. |

Completar la tabla con datos de **ese** proyecto y gestionar los cambios en la zona del dominio con guion. Conservar MX, SPF, DKIM, DMARC, verificaciones de Google, otros registros asociados al correo y servidores de nombres. Una advertencia del asistente que involucre alguno de ellos requiere detener el cambio y solicitar autorización expresa.

## Respaldo y reversión

1. Antes de editar, obtener una exportación si el panel la permite o capturas legibles de toda la zona, incluidos registros ocultos en preajustes. Guardarlas en el repositorio empresarial privado o en una carpeta con acceso controlado. Registrar tipo, host, valor exacto, prioridad, TTL y fecha. La observación DNS pública anterior es parcial.
2. Con la vista previa y el corte aprobados, aplicar únicamente el conjunto de filas web acordado. Mantener la publicación anterior disponible mientras se comprueba el estado de conexión en Firebase.
3. Verificar DNS desde más de un resolvedor, HTTPS, portada, perfiles, el destino de la redirección `www` y envío y recepción de correo de prueba con la colaboración del titular.
4. Si el cambio web falla, restaurar desde el respaldo los registros web que se sustituyeron y retirar solo las adiciones de encaminamiento de la misma intervención. Conservar las verificaciones necesarias si se reintentará el corte. Comprobar que el dominio vuelve a la página anterior y registrar la propagación esperada según TTL.
5. Ante un problema de correo, comparar el respaldo con la zona activa y preservar la evidencia. Cualquier intervención en registros protegidos requiere autorización expresa.
