# Progreso y Estado del Proyecto — TrackFlow

## 1. Completado (Hito 1 — Infraestructura AI-Ready)
- [x] Creación de rama de trabajo `feature/agent-memory-bank`.
- [x] Incorporación del briefing oficial de TrackFlow en `BRIEFING.md` y contexto procesado en `CONTEXT.es.md`.
- [x] Creación del banco de memoria inicial en `memory-bank/` (`projectbrief.md`, `techContext.md`, `progress.md`).
- [x] Definición del protocolo operativo y zonas protegidas en `AGENTS.md`.
- [x] Configuración de reglas específicas en `.agents/rules/` (`01-monorepo-boundaries.md`, `02-trackflow-domain-and-env.md`).
- [x] Formalización de la skill verificable `implement-trackflow-service` en `.agents/skills/implement-trackflow-service/SKILL.md`.

## 2. En Curso
- [ ] Apertura de Pull Request desde `feature/agent-memory-bank` hacia `main` con enlace directo a `AGENTS.md`.
- [x] Implementación del sitio web público de TrackFlow en `./uis/website/`, con información corporativa y formulario de solicitud de servicios.
- [x] Formulario público de solicitud de servicios con datos de contacto y operación.
- [x] Validación accesible y resumen de envío simulado para el formulario público.
- [ ] Conectar el formulario a un servicio de recepción de solicitudes.

## 3. Próximos Pasos (Backlog Técnico)
1. **Modelo de datos unificado:** Definir esquemas para SKUs, inventario por almacén (`US-LAX` / `ES-ZAZ`), pedidos, envíos de los 8 transportistas y devoluciones.
2. **Servicios core en `/services`:**
   - Endpoint de inventario global en tiempo real y alertas de stock bajo.
   - Agregador de estados de tracking de los 8 transportistas.
   - Motor explicable de recomendación de transportista.
3. **Interfaces en `/uis`:**
   - Vista pública de seguimiento de paquetes en `./uis/website`.
   - Dashboard operativo de almacén, última milla y devoluciones en `./uis/backoffice`.
4. **Agente de IA en `/agents`:**
   - Implementar el **Agente de Seguimiento y Recomendación de Transportista** conectado a los servicios anteriores.

## 4. Bitácora de Decisiones
- **2026-12-07:** Se establece la arquitectura base de gobernanza para agentes y se prioriza la cadena logística física (Almacén LA/Zaragoza → 8 Transportistas → Logística Inversa) como eje de desarrollo del proyecto.
