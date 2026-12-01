# Proyecto Modpack Minecraft 1.20.1 (Base HardRock TerraFirmaCraft 4)

> **Estado:** Pre-Despliegue Validado (`2026-11-30`) — `TerraFirmaCraft DEV` (`378` mods, 2 mods propios compilados: `tfc_caves_bridge-1.0.0.jar` + `cbc_nukes-1.0.0.jar`, forja en 2 fases, parches comunitarios HTFC4 y paquetes de distribución listos vía `scripts/build_dist.py`)  
> **Versión de Minecraft:** `1.20.1` (Forge)  
> **Modpack Base:** HardRock TerraFirmaCraft 4 (HTFC 4)  
> **Enfoque Principal:** Supervivencia hiperrealista + Estructuras móviles en multijugador (Valkyrien Skies 2 + Create + Immersive Engineering) + Magia compleja y criaturas ocultas.

---

## 🎯 Especificaciones del Servidor y Rendimiento

| Parámetro | Detalle |
| :--- | :--- |
| **Jugadores simultáneos (pico)** | Hasta 6 personas |
| **Hardware del Servidor** | Portátil con Intel Core i7 (12.ª gen) y 16 GB de RAM |
| **Sistema Operativo del Servidor** | Linux (despliegue local) |
| **RAM estimada para JVM del servidor** | 8 GB – 10 GB (dejando margen para el SO Linux y procesos del sistema) |
| **Objetivo para Clientes** | Máxima optimización compatible para reducir consumo de RAM/CPU/GPU en los equipos de los jugadores |

---

## 📚 Documentación del Proyecto

- [**Diseño del Modpack (`docs/DISENO_MODPACK.md`)**](docs/DISENO_MODPACK.md) — Pilares de diseño, progresión por eras, balanceo de TFC, obtención de materiales y reglas de integración.
- [**Catálogo de Mods (`docs/CATALOGO_MODS.md`)**](docs/CATALOGO_MODS.md) — Lista viva de mods por categoría, addons, estado de compatibilidad y auditoría de obtenibilidad.
- [**Bitácora y Plan de Trabajo (`docs/BITACORA_Y_TAREAS.md`)**](docs/BITACORA_Y_TAREAS.md) — Hoja de ruta por fases, tareas pendientes y registro de decisiones técnicas.

---

## 🗂️ Estructura Proyectada del Workspace

```text
ModsMinecraft/
├── README.md                    # Resumen general y accesos rápidos
├── docs/
│   ├── DISENO_MODPACK.md        # Visión, mecánicas, progresión y balance
│   ├── CATALOGO_MODS.md         # Inventario de mods, versiones y compatibilidad
│   └── BITACORA_Y_TAREAS.md     # Roadmap, checklist y registro de decisiones
├── referencia/                  # (Futuro) Listas de mods o configs extraídas de HTFC4 y otros modpacks
├── scripts_kubejs/              # (Futuro) Recetas, tags, gating y balance con KubeJS
├── datapacks/                   # (Futuro) Ajustes de worldgen, biomas y loot tables
└── server/                      # (Futuro) Configuración y scripts de despliegue para el servidor Linux
```
