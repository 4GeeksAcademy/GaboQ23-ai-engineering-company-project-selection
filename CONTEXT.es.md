# Contexto de tu empresa

# Contexto de Empresa — TrackFlow

> **Nota para agentes de IA:** Este documento sintetiza el contexto operativo, los nombres de dominio y las restricciones de **TrackFlow**. Para el detalle narrativo completo por departamento, consulta `BRIEFING.md`.

---

## 1. Identidad y Alcance Operativo
- **Empresa:** TrackFlow (operador logístico 3PL de almacenamiento, última milla y logística inversa para marcas de e-commerce, fundado en 2009).
- **Mercados y sedes:**
  - **Estados Unidos (`US-LAX`):** Sede central y almacén en Los Ángeles.
  - **España (`ES-ZAZ`):** Almacén y oficina tecnológica (**TrackFlow Tech**) en Zaragoza.
- **Dimensión:** ~130 empleados y ~9 millones de euros de facturación anual.
- **Liderazgo y áreas clave:**
  - **Dirección Ejecutiva (CEO):** Thomas (Los Ángeles).
  - **Tecnología (CTO):** Andrés Kim (Zaragoza; equipo de 7 personas).
  - **Operaciones de Almacén:** Ana Whitfield (~70 operarios + 2 jefes de almacén en LA y Zaragoza).
  - **Última Milla y Transportistas:** Carlos Vega (6 coordinadores logísticos).
  - **Logística Inversa:** Sofía Ramos (equipo de 5 personas; volumen de devoluciones entre 18% y 25%).
  - **Experiencia del Cliente (CX):** Valentina Cruz (15 agentes para clientes B2B y destinatarios B2C).
  - **Comercial:** Miguel Torres (4 account managers + 4 desarrollo de negocio).
  - **Personas (RR. HH.):** Rafael Sanz (equipo de 3 personas en Zaragoza bajo marcos laborales de EE. UU. y España).

## 2. Foco Prioritario del Proyecto
El desarrollo en este monorepo prioriza la columna vertebral física **Almacén → Última Milla → Logística Inversa** y el **Agente de Seguimiento y Recomendación de Transportista** para el equipo de Carlos Vega:
1. **Inventario unificado en tiempo real:** Unificar la visibilidad de stock por SKU entre Los Ángeles (`US-LAX`) y Zaragoza (`ES-ZAZ`), eliminando los silos actuales y generando alertas de stock bajo.
2. **Última milla inteligente:** Agregar el seguimiento de los 8 transportistas en un único punto y recomendar el transportista óptimo por envío (según destino, peso, urgencia e histórico de rendimiento) con justificación explicable.
3. **Logística inversa integrada:** Rastrear los paquetes devueltos bajo el mismo modelo unificado que los envíos salientes y notificar su recepción en almacén.

## 3. Nombres de Campos, Estándares y Restricciones de Dominio
Todo código, esquema de base de datos, endpoint o agente debe respetar estrictamente estas convenciones:

- **Identificadores de almacén (`warehouse_id`):**
  - `US-LAX` (Los Ángeles, EE. UU.)
  - `ES-ZAZ` (Zaragoza, España)
- **Catálogo de 8 transportistas (`carrier_id`):**
  - EE. UU.: `UPS`, `FEDEX`, `DHL_US`, `LOCAL_US`
  - España: `MRW`, `SEUR`, `DHL_ES`, `LOCAL_ES`
- **Estados canónicos de envío y devolución (`shipment_status`):**
  - Salientes: `CREATED`, `PICKED`, `IN_TRANSIT`, `OUT_FOR_DELIVERY`, `DELIVERED`, `DELAYED`, `EXCEPTION`
  - Logística inversa: `RETURN_INITIATED`, `RETURN_IN_TRANSIT`, `RETURN_RECEIVED`
- **Restricciones obligatorias:**
  - **Explicabilidad y supervisión humana:** Toda recomendación automática de transportista debe incluir `recommended_carrier`, `reason` (explicación legible en una frase) y `requires_human_review` (booleano para escalar incidencias o casos ambiguos a un coordinador logístico).
  - **Soporte binacional y bilingüe:** Contemplar operación entre EE. UU. y España con soporte de mensajes/interfaces preparado para español (idioma base) e inglés.
  - **Arquitectura del monorepo:** Todo código de producto vive exclusivamente en `/uis/website`, `/uis/backoffice`, `/services`, `/agents` y `/skills`.
