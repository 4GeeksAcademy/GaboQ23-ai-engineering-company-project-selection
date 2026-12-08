---
name: implement-trackflow-service
description: Implementa o extiende un servicio o endpoint de dominio en /services para TrackFlow (inventario LA/ZGZ, agregador de transportistas, recomendación o logística inversa) bajo criterios verificables.
---

# Skill: Implementar Servicio de Dominio en TrackFlow (`/services`)

## Objetivo
Construir servicios backend modulares y testeados dentro de `./services` que cumplan con las reglas del dominio logístico binacional de TrackFlow (`US-LAX` y `ES-ZAZ`), la normalización de los 8 transportistas y el protocolo de entrega del monorepo.

## Inputs requeridos
1. **Nombre del servicio o endpoint** (ej. `inventory-service`, `tracking-aggregator`, `carrier-recommender`, `returns-service`).
2. **Caso de uso y consumidor** (qué departamento de TrackFlow lo usa y si lo consume `/uis/website`, `/uis/backoffice` o `/agents`).
3. **Contrato funcional** (parámetros de entrada, filtros por país/almacén y estructura de respuesta esperada).

## Pasos de ejecución
1. **Lectura de contexto:** Revisa `services/README.md` y `memory-bank/techContext.md` para respetar el stack configurado y los códigos canónicos (`US-LAX`, `ES-ZAZ`, transportistas y estados).
2. **Definición de contratos tipados:** Define esquemas claros de entrada y salida. Si hay recomendaciones automáticas, incluye obligatoriamente `recommended_carrier`, `reason` (explicación legible en 1 frase) y `requires_human_review` (booleano).
3. **Implementación desacoplada:** Ubica el código exclusivamente dentro de `./services`, separando las reglas de negocio de los adaptadores o simuladores de los 8 transportistas, e incluyendo logs estructurados con identificador de almacén.
4. **Pruebas automatizadas:** Implementa tests unitarios que cubran el flujo exitoso y al menos dos casos límite o de error (ej. stock disponible solo en un país, transportista con incidencia o SKU inexistente).
5. **Sincronización del Memory Bank:** Actualiza `memory-bank/progress.md` con el servicio implementado.

## Criterios de aceptación verificables
La ejecución de esta skill solo es válida si cumple todos estos puntos:
- [ ] **Ruta válida:** Todos los archivos creados o editados están dentro de `./services` (sin directorios nuevos en la raíz).
- [ ] **Estándares de TrackFlow:** Utiliza los códigos canónicos `US-LAX` / `ES-ZAZ` y los estados de envío definidos en `memory-bank/techContext.md`.
- [ ] **Explicabilidad (si aplica a recomendación):** La respuesta incluye `reason` no vacío y `requires_human_review` booleano.
- [ ] **Tests en verde:** La suite de pruebas de `./services` pasa sin errores (código de salida `0`) cubriendo caso nominal y casos límite.
- [ ] **Progreso actualizado:** `memory-bank/progress.md` registra el avance completado.
