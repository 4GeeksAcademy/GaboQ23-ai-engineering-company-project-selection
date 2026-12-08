# Regla: Estándares de Dominio TrackFlow y Variables de Entorno

## Alcance
Aplica al desarrollo de servicios, modelos de datos, agentes e interfaces de usuario.

## Reglas obligatorias
1. **Modelado multi-almacén:** Toda entidad de stock o pedido debe contemplar explícitamente los almacenes `US-LAX` (Los Ángeles) y `ES-ZAZ` (Zaragoza).
2. **Normalización de transportistas y estados:** Cualquier integración o mock de los 8 transportistas (`UPS`, `FEDEX`, `DHL_US`, `MRW`, `SEUR`, `DHL_ES`, `LOCAL_US`, `LOCAL_ES`) debe traducirse a los estados canónicos definidos en `memory-bank/techContext.md`.
3. **Explicabilidad y escalado humano:** Todo endpoint o agente que recomiende un transportista debe devolver una justificación clara (`reason`) y un booleano `requires_human_review` para escalar incidencias o casos ambiguos a los coordinadores de última milla.
4. **Manejo seguro de variables de entorno:** Nunca escribas claves de API, tokens ni URLs privadas directamente en el código. Usa variables de entorno documentadas en `.env.example` y verifica que `.env` esté en `.gitignore`.
