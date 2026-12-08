# Contexto Técnico y Arquitectura — Monorepo TrackFlow

## 1. Arquitectura del Monorepo
El repositorio sigue una arquitectura modular estricta para evitar duplicidades entre interfaces, servicios de negocio y agentes:
- **`./uis/website`**: Aplicación web pública de TrackFlow (marca, servicios B2B y portal público de rastreo de pedidos para destinatarios B2C en ruta `/`).
- **`./uis/backoffice`**: Aplicación interna de operaciones con layout propio separado del sitio público (vista de entrada en `/`), destinada a los equipos de Ana Whitfield (Almacén), Carlos Vega (Última Milla) y Sofía Ramos (Devoluciones).
- **`./services`**: Backend y APIs REST/eventos que actúan como fuente única de verdad para inventario, envíos, eventos de los 8 transportistas y devoluciones.
- **`./agents` y `./skills`**: Código de producto para los agentes autónomos y sus herramientas (como el Agente de Seguimiento y Recomendación de Transportista).
- **`./.agents/`**: Infraestructura de gobernanza para asistentes de programación (`rules/` y `skills/`). Completamente aislada del código desplegable.

## 2. Decisiones Arquitectónicas y Estándares de Dominio
1. **Identificadores canónicos de almacén (`warehouse_id`):**
   - `US-LAX`: Almacén de Los Ángeles (Estados Unidos).
   - `ES-ZAZ`: Almacén de Zaragoza (España).
2. **Catálogo normalizado de 8 transportistas (`carrier_id`):**
   - `UPS`, `FEDEX`, `DHL_US`, `LOCAL_US` (operación EE. UU.).
   - `MRW`, `SEUR`, `DHL_ES`, `LOCAL_ES` (operación España).
3. **Modelo de estados canónicos de paquete (`shipment_status`):**
   - Flujo saliente: `CREATED`, `PICKED`, `IN_TRANSIT`, `OUT_FOR_DELIVERY`, `DELIVERED`, `DELAYED`, `EXCEPTION`.
   - Flujo de logística inversa: `RETURN_INITIATED`, `RETURN_IN_TRANSIT`, `RETURN_RECEIVED`.
4. **Explicabilidad y Human-in-the-Loop:**
   - Ningún motor o agente de recomendación puede actuar como caja negra: debe devolver siempre una justificación legible (`reason`) y un indicador booleano de escalado humano (`requires_human_review`) cuando detecte anomalías o baja confianza.
5. **Soporte bilingüe (ES/EN):**
   - Dado el carácter binacional de TrackFlow, las interfaces y mensajes al usuario deben diseñarse preparados para localización en español (idioma base inicial) e inglés.

## 3. Restricciones Técnicas y de Entorno
- **Cero árboles paralelos:** No crear carpetas fuera de `/uis`, `/services`, `/agents` y `/skills` para código de aplicación.
- **Seguridad y credenciales:** Prohibido incluir claves de API, tokens de transportistas o credenciales de base de datos en el código fuente o en el `memory-bank/`. Todo secreto debe gestionarse vía variables de entorno (`.env` ignorado por Git) con plantillas `.env.example`.
- **Observabilidad por diseño:** Los servicios deben emitir logs estructurados identificando país/almacén (`US-LAX` / `ES-ZAZ`) para resolver la falta de telemetría centralizada actual de TrackFlow.
