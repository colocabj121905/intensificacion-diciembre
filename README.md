# No One Is Innocent · Sprint 5

## Intensificación de diciembre

### Historia

Klark, exmilitar y guardaespaldas, acepta proteger al empresario Adrián Veyra. Una amenaza y la denuncia de un empleado lo llevan a investigar BLACK VEIL, una operación vinculada a su pasado, y ZENITH, una red clandestina. El jugador decide qué hacer con las pruebas, con el testigo y con la propuesta de Veyra. Según lo que haya hecho durante la partida, puede revelar la verdad, convertirse en cómplice o abandonar el caso.


Aventura gráfica de Klark, Adrián Veyra, BLACK VEIL y ZENITH. Versión final jugable con seis decisiones, tres finales.

## Jugar

**[Abrir el juego online](https://colocabj121905.github.io/intensificacion-diciembre/)**

Al entrar, elegí **Crear usuario** para registrarte o ingresá con un usuario ya creado. La sesión se mantiene al recargar. El saludo muestra el nombre y la cantidad de partidas terminadas. Cada usuario tiene su propia partida guardada.

Las cuentas, la sesión, los progresos y el contador se guardan en el almacenamiento local de ese navegador. No se sincronizan entre dispositivos, pueden borrarse al eliminar los datos del navegador y no son un sistema de cuentas en línea. Usá una contraseña de prueba distinta a las de otras cuentas. Las partidas anteriores a la incorporación de usuarios no se asignan automáticamente.

Abrí la carpeta en Visual Studio Code y ejecutá `index.html` con **Go Live**. No se instalan paquetes. Conservá juntas las carpetas `css`, `js`, `img` y `multimedia`. Todo el JavaScript de la aplicación está dentro de `js/` y no utiliza programación asincrónica.

El progreso se guarda automáticamente en este navegador y se recupera con **Continuar partida**, incluso después de recargar. **Nueva partida** reemplaza ese progreso. Si el navegador bloquea el almacenamiento, la partida sigue funcionando en la pestaña abierta.

Usá mouse, tacto o Tab y Enter. **V** abre la ficha y **Escape** vuelve a la escena o al menú. **Animación** desactiva las transiciones y muestra un fotograma estático de las secuencias. El tráiler se reproduce desde **Créditos** con controles y subtítulos en español.

La animación de Veyra aparece después de la tercera decisión. La nueva animación de Klark aparece después de la quinta, antes de decidir el desenlace. Las dos provienen de archivos .fla del equipo y se muestran como SVG animado, con alternativa estática.


## Cómo contribuir

Si encontrás un problema en una partida, anotá las decisiones que tomaste, el resultado esperado y lo que ocurrió. Una captura o los pasos exactos para repetirlo ayudan al equipo a corregirlo.

Para proponer un cambio, editá los archivos correspondientes y ejecutá `node --test tests/historia.test.cjs tests/guardado.test.cjs` antes de enviarlo. En la descripción del cambio, indicá qué modificaste y cómo lo probaste. Si registrás una prueba de juego, distinguí las sesiones reales de las simulaciones.


