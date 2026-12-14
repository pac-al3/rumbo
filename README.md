# Rumbo

Tu entrenador personal de rutina y hábitos, pensado para un testigo de Jehová.

Al entrar haces un **examen de partida** (sueño, comida, ejercicio, ánimo, familia, pareja, amigos, estudios o trabajo, vida espiritual y predicación: precursorado, PPAM y PPOC). Con tus respuestas, Rumbo:

- dibuja tu **rueda de la vida** y te dice tus 3 focos;
- crea tu **horario semanal** y una agenda de hoy por mañana, tarde y noche;
- te da un **programa de 12 semanas** con 2 o 3 objetivos concretos por semana;
- propone **hábitos** que empiezan pequeños y suben de escalón;
- lleva tu **predicación** del mes y del año de servicio, con el informe listo para copiar;
- cierra cada día con **3 cosas buenas** y lo primero que harás mañana.

## Cómo usarlo

Es una sola página: `index.html`. Ábrela en el navegador o publícala con GitHub Pages.

- Fuera de claude.ai, todo se guarda en tu navegador (localStorage) y el plan se crea con las reglas de la propia app. Si inicias sesión, además se guarda en tu cuenta y lo ves igual en el móvil y en el ordenador.
- Dentro de claude.ai, además se guarda en tu cuenta, Claude prepara el plan y responde a tus peticiones, puedes dictar por voz y se sincroniza con Google Calendar.

## Cuenta y varios dispositivos

Inicias sesión con tu correo y contraseña (**Mi plan › Tus dispositivos**, el icono de la persona arriba, o al empezar en un dispositivo nuevo) y tienes lo mismo en todos tus dispositivos.

- Usa un **proyecto de Supabase propio de Rumbo**, separado de Atril. Su dirección y su clave pública van en `NUBE_URL` y `NUBE_CLAVE`, dentro de `index.html`.
- Los datos se **cifran en el dispositivo con tu contraseña** antes de subir: en el servidor solo hay texto ilegible. Si olvidas la contraseña, lo de la nube no se puede recuperar (lo de tus dispositivos sigue ahí).
- Si cambias algo en dos dispositivos a la vez, se juntan los cambios de los dos.

**Preparar la nube (una sola vez):** en el proyecto de Rumbo en Supabase › SQL Editor, pega el contenido de `nube/rumbo.sql` y pulsa Run. Crea la tabla `rumbo_datos`, donde cada persona solo puede ver su propia fila.

`vendor/supabase.mjs` es la librería de Supabase.

## Actualizaciones

Igual que Atril: cuando se publica una versión nueva, Rumbo avisa arriba con **«Actualizar»** (y enseña las novedades). Al pulsarlo se instala en un momento sin perder nada. También está en Mi plan → ⋯ → «Buscar actualizaciones».

Para publicar una versión: sube `VERSION` en `index.html` y en `sw.js` (el mismo número) y añade lo nuevo en `novedades.json`.
