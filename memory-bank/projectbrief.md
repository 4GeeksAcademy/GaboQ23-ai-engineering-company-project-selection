# Project Brief — TrackFlow

## 1. Modelo de Negocio y Propuesta de Valor
- **Empresa:** TrackFlow (fundada en 2009 en Los Ángeles, Estados Unidos).
- **Propuesta de valor:** Operador logístico integral (3PL) para marcas de e-commerce. TrackFlow gestiona toda la cadena física desde que entra un pedido hasta su entrega o devolución: almacenamiento de inventario, picking y empaquetado, distribución de última milla mediante una red de 8 transportistas y gestión de logística inversa.
- **Presencia binacional y escala:** Opera en **Estados Unidos** (almacén en Los Ángeles) y **España** (almacén y oficina tecnológica en Zaragoza), con ~130 empleados y ~9 millones de euros de facturación anual.
- **Actores y liderazgo clave:**
  - **Dirección Ejecutiva (CEO):** Thomas (Los Ángeles).
  - **Tecnología (CTO):** Andrés Kim (oficina tech en Zaragoza; lidera 7 especialistas en desarrollo, datos y sistemas).
  - **Operaciones de Almacén:** Ana Whitfield (~70 operarios + 2 jefes de almacén entre LA y Zaragoza).
  - **Última Milla y Transportistas:** Carlos Vega (6 coordinadores logísticos; gestión de UPS, FedEx, DHL, MRW, SEUR y operadores locales).
  - **Logística Inversa:** Sofía Ramos (equipo de 5 personas; devoluciones representan el 18%–25% del volumen).
  - **Experiencia del Cliente (CX):** Valentina Cruz (15 agentes atendiendo marcas B2B y consumidores finales B2C).
  - **Comercial:** Miguel Torres (4 account managers + 4 desarrollo de negocio).
  - **Personas (RR. HH.):** Rafael Sanz (equipo de 3 personas en Zaragoza bajo marcos laborales de EE. UU. y España).

## 2. Problemas Principales que Resuelve el Proyecto
TrackFlow sufre de fragmentación operativa y técnica entre sus dos países:
1. **Silos de inventario:** Los almacenes de Los Ángeles y Zaragoza usan sistemas distintos (software comercial vs. hoja de cálculo avanzada) y no comparten visibilidad en tiempo real del stock por SKU.
2. **Gestión manual de última milla:** La asignación de transportista es manual y el seguimiento obliga a consultar uno por uno los portales de 8 transportistas. No existe histórico estructurado de puntualidad, incidencias por ruta ni coste por kilo.
3. **Logística inversa sin automatizar:** Las devoluciones (18%–25% del volumen) pasan todas por revisión manual y carecen de trazabilidad unificada con los envíos salientes.
4. **Deuda técnica heredada:** Un ERP de principios de los 2010, integraciones sin documentar y ausencia de telemetría centralizada provocan que las incidencias se detecten tarde.

## 3. Metas Principales y Entregables Esperados
A través de la unidad interna **TrackFlow Tech**, este repositorio construirá de forma incremental la infraestructura digital de la empresa con foco prioritario en el flujo físico **Almacén → Última Milla → Logística Inversa**:
- **Hito 1 (Actual):** Establecer la infraestructura AI-ready del monorepo (`BRIEFING.md`, `CONTEXT.es.md`, `memory-bank/`, `AGENTS.md`, `.agents/rules/` y `.agents/skills/`).
- **Capa de Servicios (`/services`):**
  - API de inventario unificado en tiempo real por SKU entre Los Ángeles y Zaragoza con alertas de stock bajo.
  - Agregador unificado de seguimiento de los 8 transportistas y motor explicable de recomendación de transportista (según destino, peso, urgencia e histórico).
  - Trazabilidad de devoluciones integrada en el mismo flujo de seguimiento.
- **Capa de Interfaces (`/uis`):**
  - Portal público (`/uis/website`) con información corporativa y consulta de tracking para consumidores finales.
  - Backoffice operativo (`/uis/backoffice`) para coordinadores logísticos, jefes de almacén y equipo de devoluciones.
- **Capa de Inteligencia (`/agents` y `/skills`):**
  - **Agente de Seguimiento y Recomendación de Transportista** para asistir al equipo de Carlos Vega: sugiere el transportista óptimo explicando el motivo en una frase, monitoriza anomalías en los 8 transportistas, escala casos dudosos a humanos y notifica arribos de devoluciones a Logística Inversa.
