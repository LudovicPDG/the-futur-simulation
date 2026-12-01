🌐 **Idioma:** [English](../EN/programing.md) · [Français](../FR/programmation.md) · **Español** · [Deutsch](../DE/programmierung.md)

---

Este proyecto sigue un método llamado «spec driven development» (desarrollo guiado por la especificación), aplicado de forma muy estricta: casi la totalidad del software debe estar descrita en la spec.

Esto presenta dos ventajas:

- el proyecto sigue siendo comprensible para personas sin conocimientos técnicos de desarrollo de software;
- el proyecto puede modificarse con la ayuda de una IA, simplemente modificando la spec.

Funcionamiento:

1. El usuario modifica la spec.
2. El usuario pide a su IA que aplique esas modificaciones.
3. La IA lee lo que el usuario ha cambiado en la spec y luego realiza los cambios correspondientes en el código.

Si la spec está traducida a varios idiomas, el usuario solo necesita modificarla en el idioma que prefiera: la IA trasladará esas modificaciones, traducidas, a todos los demás idiomas.

Si el usuario pide a su IA que modifique directamente el proyecto, sin pasar por la spec, la IA debe, además de modificar el proyecto, actualizar la spec en todos los idiomas para que siga reflejando fielmente el estado del proyecto.

Para que esto funcione, el usuario debe utilizar un sistema de control de versiones como Git. Por ejemplo, con Git, hace un `commit` y un `push` cada vez que está satisfecho con el trabajo de la IA. Esto les permite, tanto al usuario como a la IA, comparar fácilmente lo que ha cambiado y volver atrás si es necesario.

---

← [Anterior: Sistema de pruebas](./operacion.md) · [Siguiente: Estructura](./structure.md) →

| 📖 **Índice** |
| :--- |
| [Presentación](./presentacion.md) |
| [Funcionamiento](./funcionamiento.md) |
| [Sistema de pruebas](./operacion.md) |
| ▶ **Programación** |
| [Estructura](./structure.md) |
