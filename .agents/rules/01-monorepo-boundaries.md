# Regla: Fronteras del Monorepo y Separación de Capas

## Alcance
Aplica a toda creación, edición o movimiento de archivos en el repositorio.

## Reglas obligatorias
1. **Ubicación estricta de producto:**
   - Web pública y tracking B2C → `./uis/website`
   - Panel interno operativo → `./uis/backoffice`
   - APIs y servicios de dominio → `./services`
   - Agentes de IA del producto TrackFlow → `./agents`
   - Herramientas de los agentes de producto → `./skills`
2. **Aislamiento de `.agents/`:** La carpeta `./.agents/` contiene exclusivamente reglas y skills para el asistente de programación. Nunca importes módulos desde `./.agents/` hacia el código de producto ni mezcles agentes de producto dentro de `.agents/`.
3. **Lectura previa de `README.md`:** Antes de añadir código en `/uis`, `/services`, `/agents` o `/skills`, lee el `README.md` de esa carpeta y respeta sus convenciones internas.
