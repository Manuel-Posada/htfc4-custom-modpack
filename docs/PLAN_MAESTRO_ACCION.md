# Plan Maestro de Acción — Ejecución Controlada por Fases

**Objetivo:** Implementar todas las correcciones y mejoras acordadas en [`DECISIONES_AUDITORIA.md`](DECISIONES_AUDITORIA.md) sobre `C:\Users\manuel\curseforge\minecraft\Instances\TerraFirmaCraft DEV` de forma ordenada, verificable y sin regresiones, hasta dejar el servidor Linux (6 jugadores PVP) y los perfiles de cliente (Estándar y **Perfil Lite**) listos para producción.

---

## Reglas Técnicas Innegociables Durante Toda la Ejecución

1. **Respaldo previo por fase:** Antes de tocar `mods/`, `config/`, `defaultconfigs/`, `kubejs/` o `resourcepacks/`, guardar copia de seguridad de los archivos modificados.
2. **UTF-8 puro sin BOM:** Toda escritura automática de `.json`, `.snbt`, `.toml` o `.txt` se ejecuta en **Python 3 (`encoding="utf-8"`)**, jamás con PowerShell `Set-Content -Encoding UTF8`.
3. **KubeJS Rhino (`1.20.1`):** Nunca usar `const` dentro de bloques `if`, bucles o callbacks; usar `var` en ámbito de función y envolver consultas dinámicas en `try/catch`.
4. **Arquitectura bilingüe intacta:** Todo texto visible en inglés va en `TFC_Custom_Base_EN`, toda traducción va en `TFC_Custom_Guias_ES` (conservando `[Nombres de Ítem]` en inglés y **sin `& ` sin escapar** ni nombres de mods en Quests).
5. **Teclas sincronizadas:** Cualquier cambio o liberación de keybind se sincroniza en los 3 archivos (`options.txt`, `config/defaultoptions/options.txt`, `config/defaultoptions/keybindings.txt`) manteniendo `K` = Skills y `F8` = Shaders.
6. **Compuerta entre fases:** No avanzar a la siguiente fase sin validar los checks técnicos y las pruebas acordadas de la fase actual.

---

## Fase A — Limpieza Base, Mods y Arreglos Quirúrgicos *(Riesgo Mínimo)*

### Tareas
1. **Sistema único de muerte (`Corpse` PVP):**
   - Retirar `mods/tombstone-1.20.1-9.1.5.jar`, su carpeta de configuración `config/tombstone*` y el resourcepack `Corail Tombstone Redraw.zip` (limpiando `options.txt` y `defaultoptions/options.txt`).
   - Limpiar referencias de `tombstone` en `custom_magic_progression.js`, `custom_loot_and_unify.js`, `custom_skills_unlock.js`, `options.txt` / `keybindings.txt` (liberando `'` y `Alt+O`) y `MAPA_DE_TECLAS.md`.
   - Configurar `defaultconfigs/corpse-server.toml`: `only_owner = false` (saqueo PVP al instante) y `force_time = -1` (sin despawn forzado).
2. **Confirmación de dependencias de mods:**
   - Mantener **`immersive_aircraft-1.4.0+1.20.1-forge.jar`** (solo por sus piezas usadas en `Immersive Engineering`, `Immersive Geology`, `Ad Astra` y `Breezy`, manteniendo sus vehículos bloqueados en `custom_disable_redundant_vehicles.js`).
   - Mantener **`tfc_stone_tools-1.20.1-forge-1.0.8.jar`** (aporta fibras y armadura vegetal necesarias).
3. **Instalar nuevos addons agrícolas aprobados (`1.20.1 Forge`):**
   - Descargar e instalar **`TFCFertigation`** (`1.20.1 Forge`).
   - Descargar e instalar **`TFC Volcanoes`** (`1.20.1 Forge`).
4. **Menú de logros (`BetterAdvancements`):**
   - Editar `config/betteradvancements-client.toml` -> `onlyUseAboveAdvancementTabs = true` y calibrar `uiScaling` (`75–85`).
5. **Kit inicial (`Field Guide` + Quest Book por tecla):**
   - Editar `config/starterkit/kits/Kit_1.txt` (y sincronizar `inactive/Kit_1.txt` si aplica): retirar `ftbquests:book` del Slot 0, colocar `patchouli:guide_book {"patchouli:book":"tfc:field_guide"}`, y quitar `securitycraft:sc_manual` del NBT de `akashictome:tome`.
   - Añadir receta primitiva de crafteo de `tfc:field_guide` en `KubeJS` (ej. roca suelta + palo + fibra vegetal).
6. **Restaurar el knapping clásico 5x5 de TFC:**
   - Desactivar el bloqueo en `kubejs/server_scripts/knapping.js` y verificar si existe alguna receta/evento residual de golpeo en piedra endurecida para dejar el knapping 5x5 idéntico al TFC original.
   - Actualizar los tooltips de piedras en `kubejs/client_scripts/info.js`.

### Compuerta de Verificación (Fase A)
- Arranque completo del cliente hasta menú y entrada en mundo nuevo con `0` errores de carga de mods y `0` errores de KubeJS en consola.
- Confirmar in-game: golpear/abrir 5x5 con piedra suelta funciona desde el minuto 1; tecla `` ` `` abre FTB Quests; `Field Guide` aparece en el inventario inicial y en JEI con receta; pantalla de Logros muestra todas las pestañas arriba sin laterales rotos; muerte PVP genera cadáver `Corpse` saqueable al instante sin tumba de Tombstone.

---

## Fase B — Fauna (`dead_boar` + Pieles), Spawns Globales, Agricultura y `Waystones`

### Tareas
1. **Jabalíes y fauna unificada (`ButchersDelight` + `TFC` + `Untamed Wilds`):**
   - Crear ítem/cadáver propio **`kubejs:dead_boar`** con textura de jabalí oscuro, añadiendo receta TFC (`dead_boar` + cuchillo -> carne de cerdo TFC + `tfc:medium_raw_hide` + grasa + huesos + vejiga) y lógica de despiece en mundo garantizando la piel; reasignar `kubejs/data/tfc/loot_tables/entities/boar.json` y `kubejs/data/untamedwilds/loot_tables/entities/boar.json` a `kubejs:dead_boar`.
   - Devolver pieles/pelajes a los **7 depredadores de TFC** (`black_bear`, `grizzly_bear`, `polar_bear`, `cougar`, `lion`, `panther`, `sabertooth`).
   - Unificar los **6 animales de `Untamed Wilds`** sin override (`terror_bird`, `opossum`, `sawfish`, `baleen_whale`, `giant_clam`, `tarantula`) a carnes, grasas y pieles TFC.
2. **Integración de `Waystones`:**
   - En `config/waystones-common.toml`: `frequency = 0`, `spawnInVillages = false`, activar coste real de XP por distancia (`blocksPerXpLevel`, `waystoneXpCostMultiplier = 1.0`, `dimensionalWarpXpCost`) y subir `warpStoneCooldown` (`120–240` s) para incentivar navegación, trenes, carros y barcos.
3. **Estructuras y spawns de `L_Ender's Cataclysm`:**
   - En `kubejs/data/cataclysm/tags/worldgen/biome/has_structure/`:
     - `burning_arena_biomes.json`: dejar **solo Nether** (retirar `tfc:volcanic_mountains`).
     - `cursed_pyramid_biomes.json`: retirar `tfc:plains` y `tfc:lowlands` (solo biomas áridos).
     - `frosted_prison_biomes.json`: retirar `tfc:hills`, `tfc:rolling_hills`, `tfc:plateau`, `tfc:volcanic_mountains` (solo alta montaña/frío).
   - Ajustar `kubejs/data/cataclysm/worldgen/structure_set/*.json` para subir `spacing`/`separation` a una media equilibrada (ni a `<2000` bloques del spawn ni imposibles de encontrar).
4. **`Ice and Fire` (`iceandfire-common.toml`):**
   - Cambiar `"Ghost Spawn from PvP deaths" = false` (evita choques con `Corpse` y estados de muerte/zombie).
   - Espaciar/alejar cementerios (`Graveyards`) del área inicial.
   - Mantener intactos `Dragon Griefing`, `Cyclops Griefing`, `Sea Serpent Griefing`, serpientes marinas y dragones domesticados.
5. **Mapeo realista de `Alex's Mobs`, `Critters & Companions`, `Farmer's Delight TFC`, `TFCFertigation` y `TFC Volcanoes`:**
   - Auditar y mapear las especies apropiadas de `config/alexsmobs/*.json` y `Critters` a biomas TFC coherentes con clima/latitud y unificar sus drops (carnes/pieles/plumas a TFC).
   - Verificar aparición silvestre de cultivos de `Farmer's Delight TFC` (cebolla, tomate, col, arroz).
   - Configurar `TFC Volcanoes` (unificar azufre/sal/salitre en `tags.js`, erupciones seguras que no destruyan bases de jugadores) y adaptar recetas de `TFCFertigation` al tier metalúrgico TFC/Create.

### Compuerta de Verificación (Fase B)
- Probar en mundo nuevo `/locate structure` para todas las estructuras de `Cataclysm` (distancia razonable `>2000` blqs y bioma coherente), comprobar `0` Waystones salvajes/en aldeas, matar jabalíes (`tfc:boar` y `untamedwilds:boar`) y osos verificando modelo/pieles, y validar generadores de `TFCFertigation` y `TFC Volcanoes`.

---

## Fase C — Limpieza Total de *Loot Tables* de Cofres y Estructuras

### Tareas
1. Ampliar `kubejs/server_scripts/custom_loot_and_unify.js` con cobertura al 100% sobre `LootType.CHEST`:
   - Convertir/sustituir armaduras vanilla (cuero/hierro/oro/diamante/caballo), herramientas vanilla, bloques metálicos vanilla (`copper_block`, `iron_block`, `gold_block`), comidas vanilla (`beef`, `chicken`, `cooked_mutton`, `golden_carrot`, `golden_apple`) y duplicados de `Ice and Fire` (`silver_ingot/nugget/ore`, `copper_nugget`, `sapphire_gem`, espadas).
   - Reemplazar curas/manzanas doradas normales por equivalentes realistas (`firstaid:bandage`, `plaster`, `morphine`, comidas TFC).
   - Conservar **`minecraft:enchanted_golden_apple`** únicamente como botín muy raro en cofres de estructuras/jefes finales.

### Compuerta de Verificación (Fase C)
- Ejecutar pruebas de `/loot give` sobre tablas representativas de `Cataclysm`, `Ice and Fire`, `Alex's Caves` y `Artifacts` comprobando `0` ítems vanilla sin convertir y rareza correcta de la manzana dorada encantada.

---

## Fase D — Compatibilidad Total `Ice and Fire` + TFC (`IaFTFC` Nivel A + Nivel B)

### Tareas
1. **Nivel A (Ecosistema TFC):**
   - Añadir `tfc:food_items` (nutrición y caducidad) a las 6 comidas de dragón y permitir alimentación de dragones con carne fresca TFC.
   - Registrar `tfc:item_size` y `tfc:item_damage_resistance` (`crushing`/`piercing`/`slashing`) para armas y armaduras de *Ice and Fire*.
   - Purgar minerales/lingotes/armas duplicados y convertir cofres + pilas de tesoros de nidos (`goldpile`/`silverpile`) al ecosistema TFC.
   - Adaptar recetas de herramientas auxiliares (*Dragon Horn*, *Staff*, *Summoning Crystal*, *Dragonseeker*) y *Fire/Frost/Lightning Stew* con ingredientes TFC.
2. **Nivel B (Artesanía, Forja y Huevos):**
   - Implementar recetas `tfc:knapping` para **armaduras de escamas de dragón**, **herramientas de hueso de dragón** y *Dragon Flute*.
   - Añadir `tfc:item_heat`, recetas de *Dragon Forge* usando aceros TFC (`black_steel`/`blue_steel`/`red_steel`), recetas de yunque TFC (`tfc:anvil`, Tier 6–7) para piezas y equipo de **Dragonsteel**, y forja TFC de armaduras de montura de dragón.
   - Validar e implementar soporte/respaldo para garantizar la **incubación funcional** de huevos de fuego, hielo y rayo usando calor/agua de TFC.

### Compuerta de Verificación (Fase D)
- Probar en creativo/supervivencia: knapping de hueso/escamas, calentamiento y forjado en yunque TFC de Dragonsteel, caducidad de carne de dragón y eclosión real de huevos de fuego, hielo y rayo.

---

## Fase E — Sistema RPG de Skills (`10` Ramas), Sinergias Cruzadas y `FirstAid`

### Sub-paso Obligatorio de Documentación Técnica (Antes de Escribir Código)
- Verificar sintaxis y límites exactos de `puffish_skills-0.19.2` (triggers `experience.json`, expresiones, comandos), `puffish_attributes-0.8.4`, `firstaid-1.1` y `tfc_curios_weight-1.0.0`.

### Tareas
1. Reemplazar los 3 árboles actuales por **10 ramas especializadas**:
   1. *Artes Marciales y Fuerza Bruta* (daño sin armas + multiplicador escalable a armas + carga)
   2. *Esgrima, Hacha y Asta*
   3. *Puntería y Artillería*
   4. *Vigor y Resistencia* (mitigación acotada + vida/extremidad + carga)
   5. *Primeros Auxilios y Cirugía de Campo*
   6. *Silvicultura y Carpintería* (tala -> aporta a Fuerza/carga)
   7. *Prospección y Metalurgia*
   8. *Agronomía y Cocina* (incluyendo `Farmer's Delight TFC` + `TFCFertigation`)
   9. *Ingeniería y Navegación*
   10. *Sendas Arcanas* *(oculta hasta descubrir magia; incluye slots `Curios`)*
2. **Script servidor `custom_rpg_synergies.js`:**
   - XP orgánica por acción real (con anti-exploit/cooldown en rotura y colocación de bloques).
   - Atributos derivados dinámicos (Fuerza -> daño puños + fracción escalable hacia armas + mitigación de sobrecarga TFC; Resistencia -> defensa acotada `<= 15–20%` PVP + peso).
   - Maestría automática de **Primeros Auxilios por extremidad** (`head`, `body`, `arms`, `legs`, `feet`) + transferencia cruzada a las demás partes (curación extra escalada, regeneración acelerada, menos debuffs por herida, probabilidad de conservar vendas y bonus breve post-cura).
3. Textos bilingües completos en `TFC_Custom_Base_EN` y `TFC_Custom_Guias_ES` (`0` `& ` sueltos).

### Compuerta de Verificación (Fase E)
- Medir TPS con `Spark` con ticks/eventos activos (`0` picos ni lag); verificar cálculo numérico real de XP al talar/combatir/curar, sinergia de peso/daño, progresión por extremidad y respeto del tope PVP.

---

## Fase F — Auditoría y Expansión Integral de `FTB Quests`, Slots y Traducciones

### Tareas
1. **Reparación crítica de `FTB Quests`:**
   - Limpiar los `12` `& ` sin escapar en `Base_EN`.
   - Reemplazar las `42` referencias muertas de `tconstruct:` en `age-alloying.snbt` por el flujo real de *Create Metallurgy* / TFC (verificado contra HTFC 4).
   - Reparar las `2` dependencias rotas (`age-steel.snbt`, `age-space.snbt`), eliminar referencias a `securitycraft:` y `tombstone:`, y corregir los textos de knapping viejo y guía de campo.
2. **Inmersión total:** Reescribir títulos y descripciones (EN + ES) eliminando **todos** los nombres de mods (`TFC`, `Create`, `Valkyrien Skies`, etc.), conservando `[Nombres de Ítem]` entre corchetes.
3. **Separación y expansión de capítulos libres:**
   - Reorganizar en ramas claras sin bloqueo lineal: *Sendas Arcanas* (con `Waystones` al inicio de la senda), *Tierras Olvidadas y Expediciones* (*The Forgotten Lands*, cuevas abisales, jefes antiguos, dragones, reliquias), *Aldeas, Reclutas y Asentamientos*, más expansiones en *Agronomía/Volcanes* y *Navegación/Artillería*.
4. **Curva de slots (`InventoryFree` + `Curios`):**
   - Ajustar `kubejs/data/toolbelt/recipes/slot_pocket.json` (versión temprana accesible sin oro/gema), añadir entregas balanceadas en misiones normales y coordinar desbloqueos `Curios` en misiones mágicas y Skills (manteniendo caída total de ítems en PVP).
5. **Validación final:** Script verificador de `0` IDs rotos, `0` referencias a mods borrados, `0` BOMs, `0` `& ` sueltos y `100%` paridad `EN <-> ES`.

---

## Fase G — Balance de Combate (`FirstAid` + `SOL: Carrot`) y Físicas Multijugador (`VS2` + `CBC`)

### Tareas
1. Calibrar vida y picos injustos de daño en *Ice and Fire* (ej. mordisco `40` del cíclope), *Cataclysm* y *Alex's Caves* respetando la curva real de corazones (`3` base -> `10` por `solcarrot` -> hasta `30` por nutrición TFC + misiones) sin regalar el combate.
2. Configurar límites multijugador en `valkyrienskies-server.toml`, `vs_eureka.toml` y `Create Big Cannons` (tamaño máximo de nave, daño de cañones sobre estructuras VS2, pruebas de estabilidad con 6 jugadores y aviso sobre Waystones + barcos).

---

## Fase H — Empaquetado Servidor Linux y Perfil Cliente Estándar + Lite

### Tareas
1. **Servidor dedicado Linux (`i7 12.ª gen`, `16 GB RAM`, 6 jugadores):**
   - Lista exacta sin mods client-only, script de arranque Java 17 (`8–10 GB` RAM con flags optimizados), guía de pre-generación con `Chunky` (`Overworld` + `custom:deep_caves` + `twilightforest`), y perfilado de carga con `Spark`.
2. **Clientes exportables (`.mrpack` / CurseForge):**
   - **Perfil Estándar** (completo).
   - **Perfil Ultra-Ligero ("Lite")** 100% compatible con el mismo servidor (omitiendo los 6 mods puramente cliente pesados: `Physics Mod`, `Oculus`, `Sodium Dynamic Lights`, `Sound Physics Remastered`, `Presence Footsteps` y `AmbientSounds`, con `Embeddium`/`EntityCulling` optimizados).

---

## Sección Opcional Dedicada *(Post-Estabilización, Opcional)*

Mods e integraciones opcionales para evaluar **después** de validar las Fases A–H estables:
1. **`First-Person Model` (`tr7zw`) + `Not Enough Animations`:** Mod 100% cliente para ver piernas, torso y brazos en primera persona. *Regla:* Incluir solo en perfil estándar/opcional (fuera del Perfil Lite) y probar posibles desyncs visuales sobre naves en movimiento de *Valkyrien Skies* o ragdolls del *Physics Mod*.
2. **`ImmersiveMC`:** Revisión profunda por bloque TFC sin romper mecánicas nativas ni causar bugs multijugador.
3. **`CBC: Nuclear` (`cbc_nukes`) adaptado desde código abierto:** Evaluar compilación/fork ligero compatible con `Create 6.0.6 + Create Big Cannons 5.9.1 + Alex's Caves 2.0.2`.
