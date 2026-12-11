# Juez — Matrimonios en apuros, Navidad 2026

Aplicación autónoma y estática para Liliana. Grupo de Vida de Matrimonios Gómez Valles, Lakepointe Español. Evento: 11 de diciembre de 2026. Animador: Carlos. Premio: Gift card de Chilango Taco.

## Uso

1. Abre `index.html` mediante HTTPS en Safari (iPhone) o Chrome (Android). No mediante el visor de archivos.
2. En Participantes, activa parejas del listado o agrega las que lleguen. Carlos y Liliana están disponibles pero inicialmente sin inscribir. Hay siete parejas activas iniciales; no se inventaron los nombres faltantes para completar las once estimadas.
3. En Preguntas, evalúa coincidencia (dos puntos) o no coincidencia (cero). Pendiente es un estado distinto. Cierra/avanza y corrige cualquier pregunta desde el historial.
4. En Retos, elige pareja, categoría, modalidad e identificador anunciado por Carlos. Pulsa el resultado para guardar; la selección del desplegable todavía no sustituye un resultado existente. Cada pareja tiene un solo registro y un reto no puede pertenecer a dos parejas. No realizado es participación opcional con cero puntos.
5. Consulta la clasificación privada o el desempate en cualquier momento.
6. Ver premiación funciona incluso sin puntuar. La advertencia de pendientes solo aparece en la preparación privada. Iniciar presentación muestra únicamente puntos de preguntas; Revelar retos incorpora sus puntos y recalcula posiciones. Si hay empate en primer lugar, no habilita Celebrar ganadores hasta resolverlo.
7. Gira el teléfono horizontal y duplica su pantalla en TV. La presentación mantiene un área 16:9 y muestra hasta doce parejas por página. Más parejas cambia de página sin reducir letra. Mantén pulsado el título o el pie durante un segundo, o presiona Escape, para regresar al panel. El botón Atrás del navegador también regresa.
8. Antes del concurso, usa Configuración > Reiniciar concurso para borrar las pruebas conservando las parejas. Restablecimiento completo vuelve al listado inicial. Ambos piden confirmación.

## Persistencia y privacidad

Cada cambio confirmado se guarda en `localStorage`, clave `lpe.juez.navidad2026.v1`, versión de esquema 1. Las puntuaciones se derivan de los registros, nunca se acumulan incrementalmente. El estado se valida al recuperar; los errores de almacenamiento se muestran y bloquean cambios sin sobrescribir silenciosamente. Un guardado corrupto puede descargarse antes de restablecer.

Los resultados NO se envían a GitHub ni a un servidor. Permanecen en el navegador y dispositivo que los registró. Cerrar/recargar conserva la información; borrar datos del sitio, usar navegación privada o cambiar de dispositivo/origen no la conserva. No hay sincronización con la aplicación del animador. No existe acceso remoto a los resultados desde otra TV: se utiliza duplicación de pantalla.

La URL y el código alojados en GitHub Pages son públicos. “Privado” se refiere al panel de la juez frente a la pantalla pública de premiación; no constituye autenticación por cuenta o protección de la URL. No se incluyen contactos, directorios internos ni PIN. El acceso desde la página interna de la cena es un enlace al mismo origen canónico de GitHub Pages, para evitar registros separados.

## Contrato para la futura aplicación del animador

`bank.js` exporta `BANK` con 32 registros y `GROUPS`. Campos: `id`, `title`, `description`, `points`, `group`. Identificadores permanentes: CN01–CN08 (cómicos normales), NN01–NN08 (navideños normales), CS01–CS08 (cómicos sorpresa), NS01–NS08 (navideños sorpresa). No renombrar ni reutilizar IDs. Los valores sorpresa no se deben mostrar en la app pública del animador antes de premiar.

Puntos normales: 2 cada uno. Cómicos sorpresa, en orden CS01–CS08: 3, 3, 3, 2, 1, 4, 2, 4. Navideños sorpresa, en orden NS01–NS08: 3, 4, 2, 1, 3, 4, 3, 3. Superado suma el valor; no superado/no realizado suman cero. No hay penalizaciones. Total = dos por coincidencia + valor de un reto superado. El desempate no modifica puntos.

Desempate: solo parejas empatadas en primer lugar. Todas coinciden o todas fallan: continúan; resultados mixtos: salen las que fallaron. Repetir hasta una pareja. La juez puede indicar que se agotaron las preguntas y confirmar ganadora entre quienes siguen. Se conserva historial y puede corregirse la última ronda. Cambios de puntuación o de parejas activas que alteren la clasificación invalidan el desempate anterior.

## Publicación y validación

Archivos estáticos sin dependencias, cuotas ni servicios de pago. Usan rutas relativas y funcionan en una subcarpeta de GitHub Pages. Mantener la carpeta existente y agregar `juez-navidad-2026/` sin sustituir otras páginas. Fuente Kalam autoalojada (licencia SIL OFL incluida).

Ejecutar `node --test model.test.js`. Las pruebas crean datos sintéticos solo en memoria, nunca en la aplicación publicada. Cubren banco completo, coincidencias, duplicados, correcciones, disponibilidad, clasificación, empates, rondas, ganador manual, persistencia y ambos reinicios. Pruebas de interfaz realizadas en un origen local independiente, sin modificar datos reales del evento.
