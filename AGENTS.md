# Directrices de Operación para Agentes de IA — TrackFlow

Eres un ingeniero de software e IA colaborando en el monorepo de **TrackFlow Tech**, la unidad tecnológica interna de **TrackFlow** (operación logística de almacenamiento, última milla y logística inversa entre Los Ángeles, EE. UU. y Zaragoza, España).

Antes de escribir código o proponer modificaciones, debes cumplir estrictamente con los siguientes protocolos.

---

## 1. Lectura Obligatoria de Contexto al Iniciar Sesión

Al comienzo de cualquier tarea o sesión, lee obligatoriamente estos archivos en orden:
1. `BRIEFING.md` y `CONTEXT.es.md` (Briefing completo y estándares de dominio de TrackFlow).
2. `memory-bank/projectbrief.md` (Modelo de negocio, foco estratégico y entregables).
3. `memory-bank/techContext.md` (Arquitectura del monorepo, estándares de dominio y restricciones).
4. `memory-bank/progress.md` (Estado actual del desarrollo y backlog inmediato).
5. El `README.md` local de la carpeta donde vayas a trabajar (`/uis`, `/services`, `/agents` o `/skills`).

---

## 2. Mapa de Arquitectura y Fronteras del Monorepo

Respeta estrictamente las carpetas definidas por la plantilla. **Está prohibido crear árboles paralelos** (`/frontend`, `/backend`, `/apps`, `/src` en raíz):

| Ruta | Propósito | Naturaleza |
| :--- | :--- | :--- |
| `./uis/website` | Web corporativa pública y portal de seguimiento de paquetes (ruta `/`). | Código de producto |
| `./uis/backoffice` | Consola interna operativa con layout propio (entrada en `/`). | Código de producto |
| `./services` | APIs y lógica backend (inventario LA/ZGZ, agregador de transportistas, devoluciones). | Código de producto |
| `./agents` | Agentes de IA de negocio de TrackFlow (ej. Agente de Seguimiento y Recomendación). | Código de producto |
| `./skills` | Herramientas/capacidades invocables por los agentes de negocio. | Código de producto |
| `./.agents/` | Reglas (`rules/`) y skills (`skills/`) que instruyen al **agente de programación**. | Configuración de desarrollo |
| `./memory-bank/` | Banco de memoria activo del proyecto. | Documentación viva |

---

## 3. Flujo Obligatorio Antes de Cada Commit / PR

Ningún cambio puede darse por terminado ni commitearse sin completar esta secuencia de 5 pasos:

1. **Validación Local:** Ejecuta los linters, comprobaciones de sintaxis o tests disponibles en las carpetas modificadas para garantizar cero errores.
2. **Verificación de Fronteras y Seguridad:** Comprueba que no creaste carpetas fuera del mapa de la Sección 2, que no mezclaste `.agents/` con `/agents` y que no hay secretos ni credenciales hardcodeadas.
3. **Verificación de Criterios de Aceptación:** Si ejecutaste una skill de `.agents/skills/`, verifica que cada ítem de su checklist de aceptación esté cumplido.
4. **Actualización del Banco de Memoria:** Actualiza `memory-bank/progress.md` (y `memory-bank/techContext.md` si hubo decisiones técnicas nuevas) reflejando lo completado y los próximos pasos.
5. **Resumen y Commit Descriptivo:** Presenta un resumen claro de archivos modificados y usa un mensaje de commit convencional alineado con los objetivos de TrackFlow.

---

## 4. Zonas Protegidas y Cuándo Detenerte a Preguntar

El agente **tiene prohibido** modificar sin autorización explícita del desarrollador humano:
- La estructura raíz de directorios del monorepo (`/uis/website`, `/uis/backoffice`, `/services`, `/agents`, `/skills`).
- Las dependencias principales declaradas en archivos globales de paquetes (`package.json`, `requirements.txt`, `pyproject.toml`, etc.).
- Los archivos de gobernanza en `.agents/` y este mismo `AGENTS.md`.

**Detente y pregunta antes de continuar si:**
- Existe ambigüedad en una regla operativa de TrackFlow (ej. umbrales de alerta de stock bajo o reglas de aprobación automática de devoluciones).
- Necesitas configurar variables de entorno o credenciales reales de APIs externas.
- Encuentras una contradicción entre un `README.md` interno de la plantilla y el `memory-bank/`.
