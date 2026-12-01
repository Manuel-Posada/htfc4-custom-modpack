# Registro Consolidado de Decisiones de Auditoría (2026-11-29)

**Instancia de referencia:** `C:\Users\manuel\curseforge\minecraft\Instances\TerraFirmaCraft DEV` (`1.20.1`, `forge-47.4.13`, `380` mods activos)  
**Contexto clave:** Servidor multiplayer **PVP** hasta `6` jugadores en Linux (`i7 12.ª gen`, `16 GB RAM`) + **Perfil Lite** para PCs modestos.  
**Estado:** Las **15 decisiones** de los Niveles 1 al 5 están **cerradas y aprobadas** para pasar a ejecución controlada según [`PLAN_MAESTRO_ACCION.md`](PLAN_MAESTRO_ACCION.md).

---

## Nivel 1 — Arreglos Quirúrgicos

| # | Bloque | Decisión Aprobada | Detalle Técnico / Evidencia Verificada |
| :-: | :--- | :--- | :--- |
| **1** | **Menú de Logros (`BetterAdvancements`)** | **Solución limpia manteniendo el mod** | En `config/betteradvancements-client.toml`, cambiar `onlyUseAboveAdvancementTabs = false` a `true` (todas las pestañas pasan a la barra superior paginada, eliminando los bordes verticales con hitbox roto) y calibrar `uiScaling` (`75–85`). |
| **2** | **Error `& ` en Quests** | **Limpiar los `12` `& ` sin escapar + validador automático** | En `TFC_Custom_Base_EN/assets/kubejs/lang/en_us.json` hay 12 claves con `& ` sin escapar (causa del error rojo de `FTB Quests`). Se reemplazan por `"and"` / `"y"` y se añade chequeo regex antes de empaquetar. |
| **3** | **`Field Guide` + Quest Book por tecla** | **`Field Guide` crafteable y en kit inicial; Quest Book solo por tecla** | `FTB Quests` ya tiene asignada la tecla `` ` `` (`º`, sin colisiones). En `config/starterkit/kits/Kit_1.txt` se quita `ftbquests:book` del Slot 0, se entrega `patchouli:guide_book {"patchouli:book":"tfc:field_guide"}`, se añade receta primitiva de crafteo para la guía y se purga `securitycraft:sc_manual` del `[Akashic Tome]` inicial. |
| **4** | **Knapping clásico 5x5 de TFC** | **Restaurar knapping 5x5 original tal cual** | Las recetas `kubejs/data/tfc/recipes/rock_knapping/*.json` siguen intactas; se desactiva el bloqueo en `kubejs/server_scripts/knapping.js` y el golpeo en piedra endurecida si aplica. **NO se borra `tfc_stone_tools-1.20.1-forge-1.0.8.jar`** porque aporta fibras y armadura vegetal usadas por tags y misiones. Se actualizan `info.js` y las misiones iniciales. |

---

## Nivel 2 — Mecánicas Puntuales y PVP

| # | Bloque | Decisión Aprobada | Detalle Técnico / Evidencia Verificada |
| :-: | :--- | :--- | :--- |
| **5** | **Sistema único de muerte (`Corpse` vs `Tombstone`)** | **Conservar solo `Corpse` con saqueo PVP inmediato y sin despawn** | `Corail Tombstone 9.1.5` no puede desactivar sus tumbas por habilidad mágica sin chocar con `Corpse` y `TFC_punishment_for_death`. Se retira `tombstone-1.20.1-9.1.5.jar`, su pack *Redraw* y sus refs en scripts/teclas/quests. En `defaultconfigs/corpse-server.toml`: **`only_owner = false`** (el ganador PVP saquea al instante) y **`force_time = -1`** (el cuerpo no desaparece con ítems dentro). |
| **6** | **Jabalíes (`Boar`), cadáveres y fauna** | **Opción 6A (`dead_boar` propio) + pieles en depredadores + unificación total** | Crear cadáver específico `kubejs:dead_boar` con textura de jabalí que entregue carne TFC, `tfc:medium_raw_hide`, grasa, huesos y vejiga en crafteo y despiece. Devolver pieles a los **7 depredadores TFC** sin piel (`black_bear`, `grizzly_bear`, `polar_bear`, `cougar`, `lion`, `panther`, `sabertooth`) y adaptar a TFC los **6 animales de `Untamed Wilds`** sin override (`terror_bird`, `opossum`, `sawfish`, `baleen_whale`, etc.). |
| **7** | **Slots (`InventoryFree`) y `Curios` en PVP** | **Mantener `9` slots iniciales + recompensas equilibradas de bolsillos + Curios coordinados** | Se mantiene `availableSlots = 9` y `unlockedLostOnDeath = 0` (conservas los slots desbloqueados, pero **todos tus ítems caen al cadáver en PVP** para que el vencedor los saquee). Se añaden entregas progresivas de `kubejs:slot_pocket` en misiones, se ajusta su receta sin oro/gema al inicio y se reparte el desbloqueo de `Curios` entre misiones mágicas y Skills. |
| **8** | **`Waystones` y `Valkyrien Skies`** | **0 generación natural + coste XP por distancia + misión al inicio de senda mágica** | `frequency = 0` y `spawnInVillages = false` en `waystones-common.toml` (solo las fabrica el jugador). Activar coste de XP por distancia/dimensión y aumentar `warpStoneCooldown` para no anular barcos, carros ni naves. Mover la misión al inicio de la senda mágica (`arcane_expeditions.snbt` / nuevo capítulo arcano). Documentar que usar Waystones sobre barcos de *Valkyrien Skies* exige que el barco esté anclado y cargado para evitar desync. |

---

## Nivel 3 — Mundo, Agricultura, Spawns y Cofres

| # | Bloque | Decisión Aprobada | Detalle Técnico / Evidencia Verificada |
| :-: | :--- | :--- | :--- |
| **9** | **Addons agrícolas y de flora** | **Añadir `TFCFertigation` + `TFC Volcanoes`; auditar `Farmer's Delight TFC`; descartar `AFC`** | - **`TFCFertigation` (`1.20.1` Forge):** Aprobado (fertirrigación líquida N-P-K mid/late-game).<br>- **`TFC Volcanoes` (`1.20.1` Forge):** Aprobado (depósitos termales de azufre/sal/salitre, unificando minerales y configurando erupciones seguras).<br>- **`Farmer's Delight TFC`:** Ya instalado; auditar spawns silvestres.<br>- **`ArborFirmaCraft` / `TFC Farming` / `TFC Florae`:** Descartados definitivamente. |
| **10** | **Zonas de spawn, biomas y distancias** | **Mapeo realista de biomas/distancias + sin fantasmas PVP + mantener griefing de dragones/serpientes** | - **`Cataclysm`:** *Burning Arena* (Ignis) **solo en el Nether**; *Cursed Pyramid* sin `tfc:plains`/`lowlands` (solo árido); *Frosted Prison* sin colinas cálidas/volcanes; subir `spacing`/`separation` para evitar estructuras a `<2000` blqs sin hacerlas imposibles.<br>- **`Ice and Fire`:** Desactivar `"Ghost Spawn from PvP deaths"` (evita conflicto con `Corpse` y estados de zombie/muerte), alejar/espaciar cementerios, y **mantener griefing, serpientes marinas y dragones domesticados intactos**.<br>- **`Alex's Mobs` (90 archivos con 0 refs `tfc:`) y `Critters`:** Mapear biomas realistas TFC y unificar drops. |
| **11** | **Loot tables de cofres y estructuras** | **Limpieza 100% vía `LootJS` + manzana encantada ultra rara** | Ampliar `custom_loot_and_unify.js` a armaduras, herramientas, bloques de metal y comidas vanilla en todos los cofres de `Cataclysm`, `Ice and Fire`, `Alex's Caves` y `Artifacts`, más duplicados de `Ice and Fire`. Reemplazar manzanas/zanahorias doradas normales por curas realistas (`FirstAid`/TFC) y conservar `minecraft:enchanted_golden_apple` como botín muy raro. |

---

## Nivel 4 — Integración Profunda y Quests

| # | Bloque | Decisión Aprobada | Detalle Técnico / Evidencia Verificada |
| :-: | :--- | :--- | :--- |
| **12** | **Compatibilidad `Ice and Fire` + TFC (`IaFTFC`)** | **Portar Nivel A + Nivel B completo + incubación asegurada** | Implementar por Datapack + KubeJS: 6 `tfc:food_items` de dragón + alimentación con carne TFC; `item_size` + `item_damage_resistance`; limpieza de duplicados y cofres/pilas; recetas TFC de herramientas auxiliares y *Stews*; **knapping de escamas/hueso/flauta**; **calor y forja en yunque TFC (Tier 6–7) para *Dragonsteel* y armaduras de dragón**; y validación/respaldo funcional para incubar huevos de fuego, hielo y rayo en TFC. |
| **13** | **Auditoría integral y expansión de `FTB Quests`** | **Reparar todo + cero nombres de mods + separar y expandir en capítulos libres** | Reparar `42` referencias muertas de `tconstruct:` en `age-alloying.snbt` (ruta *Create Metallurgy*/TFC validada con HTFC 4), `2` dependencias rotas (`age-steel`, `age-space`), refs `securitycraft:`/`tombstone:` y textos de knapping viejo. Eliminar todos los nombres de mods (`TFC`, `Create`, `Valkyrien Skies`, etc.). Separar/expandir capítulos (*Sendas Arcanas*, *Tierras Olvidadas y Expediciones*, *Aldeas y Asentamientos*, *Agronomía/Volcanes*, *Navegación y Artillería*) para dar libertad y descubrimiento continuo. |

---

## Nivel 5 — RPG Skills, Combate, Limpieza Técnica y Opcionales

| # | Bloque | Decisión Aprobada | Detalle Técnico / Evidencia Verificada |
| :-: | :--- | :--- | :--- |
| **14** | **Sistema RPG de Skills (`10` ramas) + Sinergias + `FirstAid`** | **Arquitectura completa de 10 ramas con lectura previa de docs, progreso largo y tope PVP** | Revisar documentación oficial de `Pufferfish's Skills 0.19.2`, `Attributes 0.8.4`, `FirstAid 1.1` y `tfc_curios_weight` antes de codificar. Implementar las 10 ramas con XP por acciones reales, sinergias cruzadas (Fuerza/Resistencia/Carga/Armas), maestría progresiva por extremidad en `FirstAid` + transferencia entre extremidades, progreso de muchas horas con sensación constante de mejora y topes PVP justos (`<= 15–20%` mitigación). |
| **15** | **Combate, `immersive_aircraft`, Servidor/Lite y Opcionales** | **Conservar piezas `immersive_aircraft`; mantener dureza ajustando picos injustos; sección opcional dedicada** | - **`immersive_aircraft-1.4.0`:** **NO retirar el JAR** porque 4 líneas clave de `Immersive Engineering`, `Immersive Geology`, `Ad Astra` y `Breezy` usan sus piezas (`industrial_gears`, `engine`, `propeller`, `boiler`); sus aeronaves ya están desactivadas por script.<br>- **Combate (`FirstAid` + `SOL: Carrot` + TFC):** Conservar dureza de `3` corazones base -> progresión por comida/nutrición/misiones, suavizando únicamente picos injustos de daño en mobs externos (ej. mordisco de `40` del cíclope).<br>- **Sección Opcional Dedicada:** **`First-Person Model` (`tr7zw`) + `Not Enough Animations`** (opcional cliente fuera del Perfil Lite), **`ImmersiveMC`** y posible adaptación open-source de **`cbc_nukes`**. |
