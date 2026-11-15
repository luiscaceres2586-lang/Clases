# Panel del docente (seguimiento y administración)

Página: `docente/index.html` → en GitHub Pages: `https://TU-USUARIO.github.io/Clases/docente/` (la misma dirección de la portada, agregando `/docente/`).
Solo funciona **con internet** (lee los datos del servidor de Google).

## Qué ves y qué puedes hacer
- **Indicadores:** estudiantes, quiénes están en línea ahora, activos hoy, promedio general y clases completadas.
- **Estudiantes:** por cada uno, el **período y la semana que está haciendo**, la clase, el **avance (%)**, la **nota parcial** (se actualiza mientras juega, aunque la clase no haya terminado), el promedio, cuántas clases lleva y su última actividad. Se actualiza solo cada 20 segundos.
- **Semanas:** matriz estudiante × semana (verde = completada, amarillo = en curso con su %, rojo = nota baja).
- **Actividad:** lo último que hicieron (clases abiertas, completadas, XP).
- **Filtros:** grado, curso, materia, período y búsqueda por nombre. **⬇ Notas (Excel)** descarga las notas filtradas.
- **Ficha del estudiante** (clic en su fila): 🔑 restablecer su clave · ⛔ bloquear/activar · 🗑 eliminar perfil · y por cada clase: **nota del docente** (reemplaza a la automática; vacía = vuelve la automática) y **↺ reiniciar** esa clase.

## Instalación (una sola vez, 5 minutos)
1. En Google Apps Script abre tu proyecto, borra todo `Code.gs` y pega el contenido nuevo de **`servidor/Code.gs`** de este repositorio. Guarda.
2. **Implementar → Administrar implementaciones →** ✏️ (editar) **→ Versión: «Nueva versión» → Implementar.** La dirección (URL) se mantiene igual.
3. Abre tu hoja de cálculo y **recarga la página**. Aparece (o se actualiza) el menú **Aula Gamificada → 👩‍🏫 Crear o cambiar el usuario docente**. Escribe tu usuario y tu clave (mínimo 8 caracteres) y confírmala. La primera vez Google pide autorización: acéptala.
4. Abre el panel y entra con ese usuario y clave.

## Seguridad (léelo)
- **Tu clave NO está en el repositorio ni en el código.** Se crea desde el menú de la hoja y queda guardada solo cifrada en las propiedades del script.
- Si ya escribiste tu clave en un chat u otro lugar, **elige una distinta** en el paso 3 y no la repitas en otros sitios.
- Tras 5 intentos fallidos el acceso se bloquea 15 minutos. Tu sesión dura 6 horas; al cambiar la clave se cierran todas las sesiones.
- **Las claves de los estudiantes no se pueden ver:** se guardan cifradas (así debe ser). Sí puedes **restablecerlas**: el panel muestra la nueva clave una vez para que la anotes.
- Cualquiera puede abrir la página del panel, pero sin tu usuario y clave el servidor no entrega ningún dato.

## Cosas que debes saber
- Los datos llegan cuando los equipos de los estudiantes **están en línea** y sincronizan (cada pocos segundos mientras juegan). Quien trabaja sin internet aparece cuando vuelva a conectarse.
- **↺ Reiniciar** borra la nota y deja una marca: cuando el estudiante abre esa clase **en línea**, su equipo borra su avance local de esa clase y empieza de cero. No devuelve el XP ya ganado.
- Pruebas: `node herramientas/pruebas/probar_docente.js` simula el servidor de Google y comprueba todas las acciones (sin tocar tu hoja).
