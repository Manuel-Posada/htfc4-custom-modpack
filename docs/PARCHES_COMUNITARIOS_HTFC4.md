# Parches Comunitarios y Auditoría del Discord Oficial de HardRock TFC 4

**Fecha:** 2026-11-30  
**Origen:** Lectura directa de los canales oficiales `#htfc4-news`, `#htfc4-feedback` y `#htfc4-bugs` (Discord *Rough Day Games Community*).  
**Respaldo previo:** `backups/parches_htfc4_20261130/`

---

## 1. Estado de Versión (`0.6.7` base vs `0.7.0` oficial)

- **Última versión oficial publicada de HTFC4:** **`0.7.0`** (11 de junio de 2026; desarrollo confirmado activo el 19 de noviembre de 2026).
- **Base de nuestra instancia (`TerraFirmaCraft DEV`):** **`0.6.7`** (`TFC 3.2.20`, `Create 6.0.6`, `CBC 5.9.1`, `woodencog 1.2.8`, `modernfix 5.25.2`).
- **Decisión arquitectónica:** No actualizar en bloque los ~45 `.jar` de `0.7.0` para no romper `VS2 2.4.10` + `Create 6.0.6` + `CBC 5.9.1` + `tfc_caves_bridge` + nuestros 31 scripts KubeJS. En su lugar se portan quirúrgicamente los fixes y mejoras clave de `0.6.8`–`0.7.0` y los parches de comunidad.

---

## 2. Parches Aplicados en `TerraFirmaCraft DEV`

### A. Limpieza de mods muertos / redundantes (movidos a respaldo)
- `fragmentum-forge-1.20.1-1.0.8.jar` (retirado por HardRock en `0.6.8`).
- `super_sifting-1.1.0.jar` (retirado por HardRock en `0.6.8`).
- `car-forge-1.20.1-1.0.42.jar` + `unify_car.js` (redundante con *Valkyrien Skies 2 / Eureka! Ships*).
- `[1.20.1] SecurityCraft v1.10.1.jar` (poda aprobada en Fase 3).
- *(Nota: `bjornlib` se conserva porque `create_chimneys-1.4.0.jar` declara dependencia explícita).*

### B. Bloqueadores, crashes y exploits PVP corregidos
| Incidencia | Archivo / Parche aplicado |
| :--- | :--- |
| **Crash instantáneo del cliente al poner flores TFC en *Large Flower Pot*** (`vinery:flower_pot_big`) | `kubejs/server_scripts/custom_htfc4_fixes.js` — cancela la interacción con flores TFC / `#minecraft:flowers` y muestra aviso seguro. |
| **Imposible fundir `minecraft:blaze_powder` en crisol** (faltaba `item_heat`) | `kubejs/data/tfc/tfc/item_heats/blaze_powder.json` (`heat_capacity: 1.5`, `forging: 900`, `welding: 1200`). |
| **Dupe PVP de cobre con tuberías de invernadero** (`24 pipes × 20 mB = 480 mB` por `1 sheet = 200 mB`) | `kubejs/data/firmalife/recipes/heating/copper_pipe.json` y `oxidized_copper_pipe.json` reducidos de `20 mB` → **`8 mB`** (`24 × 8 = 192 mB`). |
| **Multiplicación infinita de carbón** (`coal -> crushing >1.0 -> enrich`) | `custom_htfc4_fixes.js` — fija `create:crushing` de `minecraft:coal` a `1x mekanism:dust_coal` exacto. |
| **Compresión de carbón a diamante bloqueada** (por `coal_block` tamaño *Huge* en *Pressure Chamber*) | `custom_htfc4_fixes.js` — añade receta `pneumaticcraft:pressure_chamber` (`32x minecraft:coal` a `4.0 bar` → `tfc:gem/diamond`). |

### C. Ports de `0.7.0` y sugerencias adoptadas de `#htfc4-feedback`
| Mejora | Archivo / Parche aplicado |
| :--- | :--- |
| **Clima de Lino (*Flax*) corregido** (port `0.7.0`) | `kubejs/data/textile/tfc/climate_ranges/crop/flax.json` (`min_temperature: 8`, `min_hydration: 40`). |
| **Motores de cohetes (`Ad Astra`) escalados por tier** | `kubejs/data/ad_astra/recipes/{steel,desh,ostrum}_engine.json` escalados a `basic` / `advanced` / `elite_induction_cell` (`calorite_engine` mantiene `ultimate`). |
| **Durabilidad de tenazas metálicas (`TFCHotOrNot`) rebalanceada** | `kubejs/startup_scripts/custom_htfc4_balance.js` (`320`–`560` cobre/bronce/latón, `780` hierro forjado, `1100` acero, `1600` acero negro, `2200` acero azul/rojo). |
| **Molienda de pedernal** (port `0.7.0`) | `custom_htfc4_fixes.js` — `minecraft:flint` en *Create Millstone* → `tfc:sand/black` + `35% tfc:powder/flux`. |
| **Molienda de granos TFC en *Create Millstone*** | `custom_htfc4_fixes.js` — los 6 granos (`wheat`, `barley`, `oat`, `rye`, `maize`, `rice`) → harina TFC. |
| **Álbum de fotos (`exposure:album`) accesible** | `custom_htfc4_fixes.js` — receta con papel, cuero y libro (sin requerir *phantom membrane* de endgame). |

---

## 3. Avisos Operativos Importantes para el Servidor (de `#htfc4-bugs`)

- **`Cold Sweat 2.4.1` + Modo Creativo:** Pasar una cuenta de servidor a modo Creativo y volver a Supervivencia provoca que las armaduras con aislamiento integrado (*Cougar/Tiger Shirt*) dejen de aislar permanentemente contra el frío. **Regla:** mantener las cuentas de juego en Supervivencia pura (usar una cuenta/mundo aparte para pruebas en creativo).
- **Pendiente opcional (post-estabilización):**
  - Revisar `Footsteps Trail` (cliente Estándar) y recopilar si aparece algún fix oficial del mod de compatibilidad de *Untamed Wilds* anunciado en agosto 2026.
  - Recordar regenerar los 3 paquetes de `distribucion/` con `scripts/build_dist.py` una vez terminadas las pruebas de `tfc_caves_bridge` y la forja en 2 fases.
