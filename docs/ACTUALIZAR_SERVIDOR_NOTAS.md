# Actualizar el servidor para las notas (v3)

El sitio sigue funcionando con el servidor anterior, pero estas mejoras solo se activan al actualizarlo:

1. Abre el proyecto de Apps Script, reemplaza el contenido de `Code.gs` por el de `servidor/Code.gs` de este repositorio.
2. **Implementar → Administrar implementaciones → editar (lápiz) → Versión: Nueva versión → Implementar.** La URL no cambia.

Qué cambia:
- Guardar avance y cargarlo es mucho más rápido: ya no lee el avance de todos los estudiantes en cada guardado.
- La nota se guarda aunque el avance de esa clase sea demasiado grande.
- Un equipo atrasado (pestaña vieja, otro celular) ya no puede bajar una nota o un avance ya guardado.
- Nueva acción `notasPropias`: la portada muestra la nota oficial del estudiante, con el ajuste del docente si lo hay.
