# Guía para defender No One Is Innocent

Usá esta guía para estudiar y explicá con tus propias palabras lo que comprendiste y lo que hiciste realmente. No presentes una prueba simulada como una prueba hecha con personas.

## De qué trata el juego

Es una aventura gráfica sobre Klark, un exmilitar que protege al empresario Adrián Veyra. Durante una investigación descubre archivos sobre la operación BLACK VEIL y una conexión con la red ZENITH. Debe decidir si protege a un testigo, conserva las pruebas o sigue a Veyra.

El jugador toma seis decisiones. Hay cuatro variables: investigación, moralidad, lealtad y corrupción. Además de los puntos, importan hechos concretos: qué pasó con los documentos y con el testigo. Hay tres desenlaces: revelar la verdad, ser cómplice o irse sin resolver el caso.

## Cómo explicar el guardado local

«El juego guarda el progreso en el navegador de la computadora usando localStorage. Al elegir una opción, se guarda una lista de los pasos de la partida. Cuando aprieto Continuar, el juego lee esa lista y vuelve a ejecutar las decisiones para reconstruir el estado. Si empiezo una nueva partida, se reemplaza el progreso anterior.»

El guardado depende de ese navegador: no se comparte automáticamente con otro dispositivo. Si se borran los datos del navegador, también puede perderse. Si el almacenamiento está bloqueado, se puede jugar en la pestaña, pero no está garantizado recuperar la partida después.

**Demostración:** empezá una partida, elegí una opción, volvé al menú o recargá la página y tocá Continuar. Mostrá que vuelve al punto guardado. Probalo antes de la defensa.

## Las decisiones y sus consecuencias

Si Klark guarda los documentos y protege al testigo, puede reunir lo necesario para denunciar, siempre que sus variables también alcancen las condiciones del juego. Si entrega los documentos o pone al testigo bajo control de Veyra, cambia lo que puede lograr después.

En la decisión final, denunciar o pactar aparecen deshabilitados cuando no se cumplen las condiciones de las decisiones anteriores. El jugador siempre puede abandonar el caso. También puede abrir «Examinar las pruebas reunidas» en escenas clave. Así puede comprobar qué pistas reunió. La historia sigue teniendo escenas principales comunes: esta mejora no elimina toda la linealidad señalada por los docentes.

## Archivos y animaciones

En assets/escenarios/editables hay cuatro archivos AI: dos azoteas y dos oficinas. En assets/animaciones están los archivos FLA. En el recorrido aparecen una secuencia de Veyra después de la tercera decisión y una de Klark después de la quinta. El juego usa versiones SVG animadas y tiene una opción para mostrar versiones estáticas.

Además, en assets/recursos_facundo están los tres AI que entregó Facundo y una cámara nueva creada con asistencia de IA. La credencial y el USB tienen movimiento mediante CSS en la página; no son nuevas animaciones FLA de Adobe Animate. La presencia de los archivos no demuestra por sí sola que cumplan cada requisito docente: hay que abrirlos en Illustrator o Animate y verificar que sean editables y que coincidan con lo solicitado.

## Mis aportes

Según lo registrado por el equipo, Facundo participó en la organización de archivos, GitHub y la preparación de un registro de playtesting simulado. Explicá solo las tareas que efectivamente hiciste, con un ejemplo concreto que puedas mostrar. Si usaste IA, contá para qué la usaste y qué revisaste o modificaste personalmente.

## Pruebas y devolución docente

Las pruebas automáticas revisan las combinaciones de decisiones y el guardado. El 14 de diciembre de 2026 pasaron 738 pruebas. Son pruebas técnicas, no pruebas con jugadores.

El registro anterior de playtesting contiene resultados simulados. No demuestra que personas reales hayan jugado. Para responder a la devolución hay que hacer sesiones reales, anotar fielmente qué pasó y no inventar comentarios. Podés usar la plantilla PRUEBA_CON_PERSONAS.md.

Antes de entregar, revisá también la consigna original, las observaciones específicas, los vínculos y las actividades complementarias. Si falta algo, registralo como pendiente.
