# Control total del tráfico — explicador 3D

[![▶ Abrir la demo](https://img.shields.io/static/v1?label=%E2%96%B6%20Abrir%20la%20demo&message=Control%20total%20del%20tr%C3%A1fico&color=df6335&style=for-the-badge&logo=googlechrome&logoColor=white)](https://mrcastillof.github.io/demo-perimetro-doble-isp/)

Explainer interactivo de preventa para la **sede principal de un cliente corporativo** (identidad reservada): **doble ISP con SD-WAN sobre un FortiGate 90G**, segmentación en VLAN y control del tráfico en una sola pasada.
Cinco etapas, escena Three.js autocontenida, sin backend, sin narración y sin modelos externos.

> Mensaje que sostiene la demo: **el tráfico elige la mejor ruta sin perder el control ni la visibilidad.**

## Abrir la demo

No hay botón «ejecutar» en GitHub para un sitio estático: se abre con el enlace de GitHub Pages que publica este repositorio.

- **En línea:** https://mrcastillof.github.io/demo-perimetro-doble-isp/
- **Modo grabación** (sin pistas ni pie, recorrido en pausa): https://mrcastillof.github.io/demo-perimetro-doble-isp/?grabar=1
- **En GitHub:** pestaña *Environments* → `github-pages` → botón *View deployment* apunta a esa misma URL.

```powershell
cd <carpeta-del-proyecto>            # esta carpeta: demo-perimetro-doble-isp
node "$env:USERPROFILE\.dsh\skills\explicador-3d-preventa\scripts\serve.mjs" . --abrir
```

- `?grabar=1` — oculta pistas y pie, deja el recorrido en pausa. Es el modo para grabar pantalla.
- `?etapa=3` — abre directamente en la etapa 3.
- `?despiece=60` — fija la vista explosionada al 60 %.
- `?xray=1` — carcasa translúcida al cargar.

La narración se graba aparte: este proyecto no genera voz ni audio.

## Licenciamiento por vigencia

El botón **Licenciamiento** de la cabecera abre un panel con el BOM del proyecto por vigencia:

- **1 año · 3 años · 5 años**, con los SKU de cada hoja (`-12`, `-36`, `-60`).
- Siete líneas por vigencia: equipo FG-90G, bundle con UTP, bundle con Enterprise, licencia ATP, licencia UTP, licencia Enterprise y servicios de implementación.
- Las cinco líneas de compra alternativa llevan la marca **alternativa** y no se suman: la nota del escenario cuenta solo lo que sí se suma (equipo y servicios).
- Sin precios: equipo, SKU, descripción y cantidad.
- Debajo de la tabla, el panel incluye **Alcance Enterprise (detalle)** —servicio por servicio frente a ATP y UTP, con los exclusivos de Enterprise resaltados— y un **Resumen corporativo** de la sede (plataforma, conectividad, segmentación, licenciamiento, implementación y riesgos), también sin precios ni datos del cliente.

Los datos viven en `theme.json`, en el bloque `licenciamiento`; para añadir una vigencia se edita ese bloque y se regenera el sitio.

## Recorrido

| # | Etapa | Qué resuelve |
|---|---|---|
| 01 | Dos enlaces, una salida | Contexto: dos proveedores, una zona SD-WAN, cuatro segmentos VLAN y el hallazgo de invitados/IoT. |
| 02 | Dentro del 90G | Despiece del equipo protagonista: puertos WAN de 10 G, ocho LAN, reenvío acelerado, CPU y alimentación. |
| 03 | La ruta se elige sola | Decisión: Performance SLA, reglas SD-WAN, failover 100/0 y sus límites. |
| 04 | Sale inspeccionado, no solo enrutado | Control: IPS, antivirus, aplicación, URL/DNS, SSL y DLP en la misma sesión, con FortiGuard como fuente de veredictos. |
| 05 | Lo visible y lo que queda fuera | Cierre honesto: cobertura por VLAN y los dos límites del alcance (aislamiento de VLAN 40 y falta de alta disponibilidad). |

## Qué es dato y qué es montaje

**Viene del anexo técnico del cliente** (requerimiento, propuesta, conversación de preventa, documento técnico y topología de referencia):

- Dos proveedores de Internet, uno por puerto WAN (WAN1 principal, WAN2 respaldo).
- FortiGate 90G: 8 × GE RJ45 LAN, 2 × 10GE RJ45/SFP+ WAN compartidos, 4,5 Gbps IPS, 2,5 Gbps NGFW, 2,2 Gbps protección de amenazas, 2,6 Gbps inspección SSL, 3 millones de sesiones TCP, 124.000 nuevas sesiones por segundo, 5.000 políticas; licenciamiento Enterprise Protection.
- Zona SD-WAN con WAN1 y WAN2, Performance SLA, reglas de selección de enlace y modos de reparto (failover, weight/volume, spillover, por sesión).
- Segmentación propuesta VLAN 10 usuarios, 20 servidores, 30 Wi-Fi, 40 invitados/IoT.
- Hallazgos del anexo: invitados e IoT compartidos en la LAN; equipo único sin alta disponibilidad.
- Límites citados: el reparto es por sesión y no por paquete; publicar servicios exige IP pública, DNS y VIP por proveedor.

**Es montaje ilustrativo, no dato del cliente:**

- La posición de los equipos en la escena, el color de cada dispositivo y el trazado/velocidad de los enlaces.
- La forma en que se representa el despiece, el bus interno y la nube de FortiGuard (primitivas de Three.js, sin ficheros de fabricante).
- Los gráficos de actividad del inspector (patrones de ejemplo, sin cifras atribuidas a una medición real).
- Los anchos de banda de los ISP y el inventario de usuarios, servidores y AP: **no fueron suministrados** y no se representan.

Sin logos de fabricante. El chasis solo lleva texto plano (`FORTIGATE 90G`).

## Confidencialidad

- La demo no muestra el nombre del cliente ni datos que permitan identificarlo: la cabecera dice «Sede principal» y el pie «Escenario de preventa».
- El anexo de origen y el resto de documentos del expediente quedan fuera de esta carpeta; aquí solo se citan como fuente.
- Si se comparte el paquete, revisa que la ruta contenedora no delate el nombre del cliente: copia solo `demo-perimetro-doble-isp/` a una carpeta neutra o genera un ZIP con esa raíz.

## Verificación

```powershell
node "$env:USERPROFILE\.dsh\skills\explicador-3d-preventa\scripts\site-check.mjs" . --out ..\_verificacion --widths 1440,768,390 --verbose
node "$env:USERPROFILE\.dsh\skills\explicador-3d-preventa\scripts\frame-capture.mjs" . --out ..\_capturas --tira
```

Resultado de la última pasada: **42/42 chequeos duros OK** (incluye el panel de licenciamiento, su tabla de alcance Enterprise y el resumen corporativo), cero excepciones, cero `console.error`, cero peticiones fallidas, sin desbordamiento en 1440, 768 y 390 px, y ~60 fps con GPU Intel Iris Xe (≈17 ms/frame, 178 llamadas de dibujo, 29 k triángulos).

## Estructura

```
demo-perimetro-doble-isp/
├─ index.html      # shell de la página
├─ styles.css      # sistema visual
├─ theme.json      # todo el contenido y la composición (fuente del tema)
├─ src/            # motor: escena, kit de dispositivos, etiquetas, flujos, interfaz
└─ vendor/         # three.js vendorizado
```

Para cambiar el guion no hace falta tocar `src/`: todo el texto, las cámaras, los flujos y las zonas viven en `theme.json`.
