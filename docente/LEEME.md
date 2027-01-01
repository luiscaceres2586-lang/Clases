# Centro de control del docente

> Hay **dos páginas** de docente que comparten el mismo servidor y la misma clave:
> - `docente/centro.html` → **Centro de control** (esta guía): estadísticas, tiempo en pantalla, salidas de pestaña, intentos, vidas, avatares, XP y pausar clases.
> - `docente/index.html` y `docente/dashboard.html` → paneles anteriores (planilla imprimible, mensajes, períodos).

Página: `docente/centro.html` → `https://TU-USUARIO.github.io/Clases/docente/` (la dirección de la portada + `/docente/`).
Funciona desde **cualquier computador o celular con internet**. Sin tu usuario y clave el servidor no entrega ningún dato.

## Qué puedes ver
Filtros arriba: **curso** (401, 402, 403, 501, 502), **materia** (Aritmética / Tecnología), **período** y **semana**. Así ves, por ejemplo, solo «401 · Aritmética · Período 4».

| Pestaña | Para qué sirve |
|---|---|
| **Resumen** | Estudiantes, en línea, activos hoy, avance medio, promedio, tiempo medio y alertas; distribución de notas, avance por semana, tiempo en pantalla, ranking de XP, lo más urgente y la actividad reciente. |
| **Estudiantes** | Tabla ordenable: avance, promedio, **tiempo en pantalla**, **salidas de pestaña**, **intentos**, vidas usadas, último ingreso y XP. Botón **⬇ Excel (CSV)** e **Imprimir / PDF**. |
| **Semanas** | Matriz estudiante × semana con la nota (colores) o el % de avance si va en curso. Pasa el mouse por una casilla: avance, tiempo, salidas e intentos. |
| **Atención** | Avisos automáticos: más de 3 días sin entrar, notas bajo 3, 10 o más salidas de pestaña, 4 o más intentos, 3 o más vidas usadas, notas muy altas en muy poco tiempo y cuentas bloqueadas. |
| **Clases** | **Pausar o abrir** cada clase (por semana, materia y grado) y escribir un **aviso** para todos. Cuántos estudiantes la han abierto. |
| **Actividad** | Últimos movimientos del Aula. |

## Qué puedes hacer con cada estudiante (clic en su nombre)
- 🖼️ **Cambiar su avatar** (10 opciones) · ✏️ corregir **nombre** y **N° de lista** · ⭐ **sumar o restar XP**.
- 🔑 **Restablecer su clave** (las claves actuales no se pueden ver, así debe ser; la nueva aparece una sola vez para que la anotes).
- ⛔ Bloquear / activar la cuenta · 🗑 eliminar el perfil (pide escribir su apodo para confirmar).
- Por clase: **nota del docente** (reemplaza la automática; vacía = vuelve la automática), **❤️ devolver vidas** (+1 o +3) y **↺ reiniciar** la clase.

## Qué se mide (y qué NO)
Por estudiante y semana: **tiempo activo en pantalla** (pestaña visible, con foco y con movimiento en el último minuto), **cuántas veces salió de la pestaña o de la ventana**, **cuánto tiempo estuvo fuera**, **cuántas veces abrió la clase**, **intentos**, **vidas usadas** y **notas de cada intento**. No se guarda lo que escribe ni lo que responde.
Los datos llegan cuando el estudiante tiene internet: quien trabaja sin conexión aparece cuando vuelva a conectarse. La página se actualiza sola cada 20 segundos.

## Instalación (una sola vez, 5 minutos)
1. En Google Apps Script abre tu proyecto, borra todo `Code.gs` y pega el contenido nuevo de **`servidor/Code.gs`**. Guarda.
2. **Implementar → Administrar implementaciones →** ✏️ **→ Versión: «Nueva versión» → Implementar.** La dirección (URL) no cambia.
3. En tu hoja de cálculo recarga la página y usa el menú **Aula Gamificada → 👩‍🏫 Crear o cambiar el usuario docente** (usuario de 4 a 30 caracteres y clave de **mínimo 8**).
4. Abre la página del centro de control y entra con ese usuario y clave.

## Seguridad (léelo)
- La clave se valida **en el servidor** y se guarda solo cifrada. **No pongas tu clave en el código ni en el repositorio.** Tras 5 intentos fallidos el acceso se bloquea 15 minutos; la sesión dura 6 horas.
- ⚠️ Las clases del repositorio todavía contienen una clave de docente escrita en texto (`CLAVE_DOC`) para un panel dentro de la clase. Como el repositorio es público, **cualquiera puede leerla**: no uses esa misma clave aquí y, si la usas en otro sitio, cámbiala.
- Todo lo que cambias (clases pausadas, vidas, notas) queda en tu hoja de Google, no en el repositorio.

## Cómo llegan tus cambios a los estudiantes
- **Clase pausada / aviso:** se consulta al abrir el mapa y cada clase (se guarda 60 segundos). Un candado reemplaza el botón de entrar.
- **Vidas devueltas, nota del docente, reinicio:** el estudiante las recibe la próxima vez que abra esa clase **con internet** (la página puede recargarse una vez sola).
- **Avatar, XP, nombre y estado:** se ven en su siguiente sincronización.

## Pruebas
`node herramientas/pruebas/probar_docente.js` y `node herramientas/pruebas/probar_control_docente.js` simulan el servidor de Google y comprueban todas las acciones (sin tocar tu hoja).
Para ver el panel con estudiantes inventados: `node herramientas/pruebas/servidor_http.js` y abre `docente/centro.html?api=http://localhost:8787` (usuario `profe`, clave `ClaveDePrueba-2026`).


## Vidas devueltas que sí llegan (diciembre 2026)
`docVidas` ahora deja además una marca (`vr`) en el avance de la clase. El equipo del estudiante la aplica **una sola vez** al abrir la clase con internet,
**aunque tenga avance sin enviar** (antes, ese avance local ganaba y las vidas volvían a quedar gastadas). Probado con las clases reales de los dos motores
(`herramientas/pruebas/probar_control_docente.js` comprueba el servidor; el cliente está en `recursos/js/aula-sync.js`, función `aplicarRepuestas`).
