# Auditoría Exhaustiva de Progresión, Misiones, Loot Tables y Lecciones Técnicas

**Última actualización:** 2026-11-29  
**Estado:** Auditoría integral ejecutada sobre los **13 capítulos + grupos de `FTB Quests` (`845` claves bilingües)**, los **380 mods instalados**, las **loot tables de estructuras/cofres**, los **libros esenciales** y los **345 atajos de teclado**.

---

## 1. Lecciones Técnicas Aprendidas (Post-Mortem de Errores Reales)

| Incidente Detectado | Causa Raíz Exacta | Corrección Definitiva y Regla Preventiva |
| :--- | :--- | :--- |
| **1. Reliquia (`custom:abyssal_relic`) fallaba al hacer click derecho** | Rhino (motor JS de KubeJS 1.20.1) lanzó `TypeError: redeclaration of var destLevel` al evaluar declaraciones `const` anidadas dentro de bloques `if` en `ItemEvents.rightClicked`. | Convertidas todas las declaraciones internas en los 9 scripts `custom_*.js` a `var` en ámbito de función + `try/catch` en cálculo de altura y plataforma segura `3x3` de `livingrock`. **Regla:** Nunca usar `const` dentro de bloques `if`/bucles en KubeJS Rhino. |
| **2. Estructuras de `Cataclysm` no aparecían (`/locate` fallaba)** | En `L_Enders_Cataclysm-3.31.jar`, las estructuras apuntan a `#cataclysm:has_structure/<tag>`, pero los JSON se habían colocado un nivel arriba (`tags/worldgen/biome/`) sin la subcarpeta `has_structure/`, además de tener BOM UTF-8 en 2 tags de spawn. | Creados los **8 tags `has_structure/*.json`** + `required_sunken_city_surrounding.json` + `amethyst_nest.json` sin BOM dentro de `kubejs/data/cataclysm/` (activo globalmente en cualquier mundo nuevo) y empaquetado `datapack_cataclysm` con `pack.mcmeta` (`pack_format: 15`). |
| **3. `FTB Quests`, `Skills` y 5 entradas de `TFC Field Guide` seguían en inglés pese a activar `TFC_Custom_Guias_ES`** | En Forge `1.20.1`, `KubeJS Resource Pack [assets]` se inyecta **siempre al final** de `ResourceManager` (después de `file/TFC_Custom_Guias_ES`), pisando cualquier clave o libro definido en `kubejs/assets/`. Además, 11 capítulos `.snbt` seguían hardcodeados en inglés. | Creado **`TFC_Custom_Base_EN`** cargado justo **antes** de `TFC_Custom_Guias_ES` en `options.txt` y `defaultoptions/options.txt`, moviendo allí los textos base en inglés (`845` claves de Quests + Skills + las 5 páginas custom de HardRock). Así `Guias_ES` gana siempre al activarse y `Base_EN` respalda el inglés al desactivarse. |
| **4. Caracteres corruptos (`Ã±`/`Ã³`) en `TFC Field Guide` y `**` en IE** | Windows PowerShell 5.1 escribe BOM UTF-8 con `Set-Content -Encoding UTF8` (que rompe `Gson` en Java) y lee `.ps1` sin BOM como ANSI Windows-1252, corrompiendo tildes. En IE, `es_es.json` oficial traía `§l**Registro de cambios**§r` literal. | Migrada toda generación de JSON/SNBT/libros a **Python 3 UTF-8 puro sin BOM** (`0` BOMs y `0` mojibake verificados en `156` JSONs) y limpiados los `**` literales en IE. |
| **5. Teclas duplicadas y atajos esenciales sin asignar (`<unbound>`)** | `DefaultOptions` lee `config/defaultoptions/keybindings.txt` (con sufijo `:NONE`), y tras limpiar colisiones habían quedado en `unknown` atajos necesarios como el Mapa Geológico (`tfcgenviewer`), Conocimiento/Compendio de `Tombstone`, Waypoints rápidos y `Artifacts`. | Preservados los 5 arreglos de mundo (`Ctrl+J`, `Ctrl+K`, `Ctrl+L`, `Ctrl+N`, `Alt+T`, `F8` Shaders, `K` Skills) y asignados sin colisiones los 11 atajos esenciales faltantes (`Ctrl+M` Mapa Geológico, `.` Nuevo Waypoint, `'` Tombstone Perks, `Alt+O` Compendio, etc.), sincronizando los **345 keybinds** en los 3 archivos. |

---

## 2. Hallazgos y Correcciones de la Auditoría de Progresión y Recetas

Al auditar automáticamente los `814` textos únicos de los 13 capítulos `.snbt`, todas las recetas de `kubejs/data/` y las tablas de botín de los mods añadidos, se corrigieron **7 fallos ocultos de progresión** que venían heredados o desconectados:

1. **Portal a *Twilight Forest* bloqueado en `1.20.1` (`magic_crystal.json`):**
   - *Fallo:* `kubejs/data/pneumaticcraft/recipes/pressure_chamber/magic_crystal.json` pedía ítems con el namespace antiguo de 1.18 `beyond_earth:raw_ostrum/desh/calorite/ice_shard` (inexistentes en `1.20.1`, donde el mod es `ad_astra`), haciendo imposible abrir *Twilight Forest* en supervivencia.
   - *Solución:* Corregido `magic_crystal.json` a `ad_astra:*` **y añadida en `custom_magic_progression.js` una Ruta Arcana paralela en juego medio** (`[Mana Diamond]` + `[Source Gem]` + `[Spirit Attuned Gem]` + `[Brass Sheet]` + amatista + polvo de gema), reflejada también en `magic_twilight_forrest.snbt`.
2. **Typo en `hoglin_hide.json` de HardRock:**
   - *Fallo:* `cild_sweat:hoglin_hide` (namespace mal escrito) impedía obtener piel térmica de hoglin al despiezar.
   - *Solución:* Corregido a `cold_sweat:hoglin_hide`.
3. **Textos obsoletos de *Tinkers' Construct* y teclas falsas en `FTB Quests`:**
   - *Fallo:* `age-alloying.snbt` mandaba leer la *Encyclopedia of Tinkering* (mod ausente en HTFC 4, reemplazado por *Create Metallurgy*); `tips.snbt` indicaba las teclas `"b"` y `"n"` para el mapa geológico; `survive.snbt` indicaba `Ctrl+H` en vez de `H` para heridas y decía que los tornados destruían bloques.
   - *Solución:* Corregidos tanto en inglés (`TFC_Custom_Base_EN`) como en español (`TFC_Custom_Guias_ES`) con las máquinas e instrucciones reales (`Create Metallurgy`, `Ctrl+M`, `.`, `H`).
4. **Limpieza integral de *Loot Tables* de cofres (`custom_loot_and_unify.js`):**
   - *Fallo:* Cofres de `Cataclysm`, `Ice and Fire`, `Alex's Caves`, `Artifacts` y `Botania` podían generar picos/espadas vanilla (`iron_pickaxe`, `diamond_sword`), panes/cultivos vanilla (`bread`, `wheat`, `carrot`, `potato`, `apple`) y menas/gemas vanilla fuera del sistema de TFC.
   - *Solución:* `LootJS` ahora convierte globalmente lingotes, pepitas, menas en bruto, carbón, diamantes, esmeraldas, herramientas/armas vanilla y alimentos vanilla de todos los cofres hacia sus equivalentes reales de TerraFirmaCraft, además de anular drops de menas vanilla en `custom:deep_caves`.
5. **Ingredientes raros vanilla sin bloqueo por RNG (`custom_magic_progression.js`):**
   - Añadidas síntesis mágicas equilibradas para `minecraft:ender_pearl` (infusión de maná), `minecraft:blaze_rod` (Source + polvo de blaze + varilla de latón + azufre), `minecraft:phantom_membrane` (plumas + cuero + ceniza espiritual) y `minecraft:prismarine_shard` / `prismarine_crystals`, además de unificar inputs vanilla (`iron_ingot`, `gold_ingot`, `copper_ingot`, `diamond`, `emerald`, `chest`, `planks`, `cobblestone`, `leather`, `feather`, `bookshelf`) en los 21 mods de aventura/magia.
6. **Coexistencia de aldeas `MCA Reborn` + `Villager Recruits` + `WorkersTFC` (`mca.json`):**
   - Ajustado `"fractionOfVanillaVillages": 0.35` en `config/mca.json` para que en el Overworld de TFC coexistan aldeas sociales humanas de MCA (65%) y aldeas clásicas (35%) compatibles con mesas de contratación de `WorkersTFC` y `Recruits`.

---

## 3. Cobertura Bilingüe Alcanzada (`TFC_Custom_Base_EN` + `TFC_Custom_Guias_ES`)

Manteniendo el idioma del cliente en **`en_us`** (todos los `[Nombres de Ítems]` en inglés para JEI), activar/desactivar `TFC_Custom_Guias_ES` en *Options -> Resource Packs* conmuta limpiamente:

- **FTB Quests (100%):** Los **13 capítulos completos + grupos (`845` claves)** traducidos al español.
- **Pufferfish's Skills (100%):** Los **81 nodos y 3 categorías** traducidos al español.
- **TerraFirmaCraft Field Guide:** Las **15 categorías** del ecosistema TFC + los **11 capítulos completos de *Primeros Pasos*** + las **5 entradas personalizadas de HardRock** (`ores_and_minerals`, `bloomery`, `leather_making`, `ovens`, `tfc_ie_changes/ores`) + títulos guía de *El Mundo* y *Mecánicas Avanzadas* en UTF-8 puro.
- **Immersive Engineering (100%):** **84 / 84 páginas** del *Engineer's Manual* + `235` claves UI sin bug `**`.
- **Alex's Caves (100%):** **74 / 74 páginas** del *Cave Compendium* (incluyendo `Candy Cavity`, `Luxtructosaurus`, `Atlatitan` y `Tremorzilla`) + `12` títulos.
- **Alex's Mobs (100%):** **91 páginas** del *Animal Dictionary*.
- **Ice and Fire (100%):** **85 páginas** del *Bestiary* + `30` claves de índice.
- **Magia, Create y Muerte:** **Botania** (`1,095` claves de *Lexica Botania*), **Occultism** (`963` claves de *Dictionary of Spirits*), **Ars Nouveau + Elemental** (`418` claves de *Worn Notebook*), **Create** (`1,101` escenas 3D *Ponder*), **Corail Tombstone** (`346` claves) y mensajes tutoriales de **FirstAid**, **PVP Flagging** y **Simple Voice Chat**.

---

## 4. Hallazgos del Playtest en Supervivencia (2026-11-29)

El análisis completo de los **12 puntos** reportados en supervivencia (incluyendo viabilidad técnica del sistema RPG profundo, compatibilidad `IaFTFC` y matriz de los 6 addons agrícolas/flora) se encuentra en [`docs/AUDITORIA_PLAYTEST_SUPERVIVENCIA.md`](AUDITORIA_PLAYTEST_SUPERVIVENCIA.md). A continuación se resumen las **7 nuevas incidencias técnicas** confirmadas durante esta auditoría:

| Incidencia Detectada en Supervivencia | Causa Raíz Exacta Verificada | Plan / Acción Recomendada |
| :--- | :--- | :--- |
| **1. Error rojo en FTB Quests (`Invalid formatting! You must escape whitespace after &`)** | En `TFC_Custom_Base_EN/assets/kubejs/lang/en_us.json` existen **12 claves con `& ` sin escapar** (`arcane_expeditions`, `transport` y `skills.tfcc.*`); FTB Quests reserva `&` para códigos de color (`TFC_Custom_Guias_ES` tiene `0`). | Reemplazar `& ` por `"and"` / `\& ` en `Base_EN`, eliminar menciones a nombres de mods en `ftbquests.*` y validar con script regex. |
| **2. Menú de logros bloquea pestañas verticales intermedias (`BetterAdvancements`)** | `config/betteradvancements-client.toml` tiene `onlyUseAboveAdvancementTabs = false` y `uiScaling = 70`; el desbordamiento a bordes verticales desalinea los hitboxes de clic. | Activar `onlyUseAboveAdvancementTabs = true` (paginación superior) y ajustar `uiScaling` (o evaluar reemplazo por *Reliable Advancements*). |
| **3. Jabalíes (`Boar`) sueltan `Pig Carcass` y no dan piel en el mundo** | `kubejs/data/tfc/loot_tables/entities/boar.json` suelta `butchersdelight:deadpig`; `ButchersDelight` carece de variante/procedimiento *skinned* para cerdo en mundo (la piel `tfc:medium_raw_hide` solo sale en crafteo `dead_pig.json`), y `untamedwilds:boar` mantiene loot vanilla. | Implementar piel al despiezar en mundo o crear cadáver dedicado `kubejs:dead_boar` y unificar `untamedwilds:boar`. |
| **4. Bloqueo del knapping 5x5 clásico de TFC (`tfc_stone_tools`)** | Las recetas `kubejs/data/tfc/recipes/rock_knapping/*.json` siguen intactas; solo `kubejs/server_scripts/knapping.js` (19 líneas) cierra el contenedor. **No borrar `tfc_stone_tools`**, ya que aporta `plant_fiber` / armadura vegetal usada en misiones. | Desactivar `knapping.js`, mantener `tfc_stone_tools` por sus fibras/armadura y actualizar tooltips (`info.js`) y misiones. |
| **5. Pirámide y `Koboleton` (`Cataclysm`) en llanura verde + `Ghost` (`Ice and Fire`) en Día 1** | `cursed_pyramid_biomes.json` incluía `"tfc:plains"` y `"tfc:lowlands"` (`frosted_prison_biomes.json` incluye colinas/volcanes); además, `entity.iceandfire.ghost` de cementerios cercanos ataca con magia letal al inicio de 3 corazones. | Depurar tags de bioma `Cataclysm` a climas reales + auditar distancias y zonas de spawn de todos los mods añadidos. |
| **6. Conflicto activo de muerte: `Corail Tombstone` vs `Corpse`** | Pese a `no_grave_dimension`, al morir se creó tumba bloqueada en `overworld` con `[Grave's Key]` y `Ghostly Shape` mientras `corpse-1.0.23.jar` sigue activo. | Definir **un único sistema de muerte** (recomendado: conservar `Tombstone` con config coherente y retirar `Corpse` + compats). |
| **7. Huecos de progresión: `Waystone` temprana, `Field Guide` sin crafteo y `slot_pocket` sin misiones** | `transport.snbt` cuelga `Waystone` del nodo raíz (`1BC79A402028CFA7`); `Field Guide` solo se abre en pestaña lateral (oculta al ver Curios) y `kubejs:slot_pocket` (`InventoryFree`) no tiene entregas ni en misiones normales ni mágicas. | Reubicar `Waystone` a juego medio/mágico, añadir crafteo/acceso claro a `Field Guide` y auditar la curva completa de slots (`InventoryFree` + `Curios` + `Skills`). |
