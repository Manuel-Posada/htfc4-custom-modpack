# Catálogo de Mods (1.20.1 Forge)

> **Base auditada:** `HardRock TerraFirmaCraft 4` (`1.20.1`, `forge-47.4.13`, **325 mods**).  
> Listas completas exportadas en `referencia/`: `HTFC4_mods.txt`, `AutoTFC_mods.txt`, `FarHorizons_mods.txt`, `TFAdventure_mods.txt`, `TFCOptimized_mods.txt`.

**Leyenda de Estados:**
- `🟢 Base` — Ya incluido en HardRock TFC 4.
- `🟡 Propuesto` — En la lista de deseos; falta validar versión exacta o prueba de arranque.
- `🔵 Por evaluar` — Candidato a revisar (o heredar de los otros modpacks de CurseForge).
- `🟠 Requiere ajuste` — Compatible, pero requiere addons de compatibilidad, KubeJS o datapacks (recetas, worldgen o HP).
- `⚠️ Crítico` — Conflicto técnico importante que requiere decisión arquitectónica.
- `🔴 Descartado` — Incompatible o demasiado pesado para el servidor.

---

## 1. Base ya incluida en HardRock TFC 4 (`forge-47.4.13`)

| Mod / Componente | Versión en HTFC 4 | Estado | Notas |
| :--- | :--- | :---: | :--- |
| **Create** | `6.0.6` | `🟢 Base` | **¡Dato clave!** HTFC 4 ya trae Create 6 + más de 15 addons (ver abajo). |
| **Create Big Cannons** | `5.9.1` | `🟢 Base` | Ya incluido en HTFC 4. |
| **Addons de Create en HTFC 4** | Varios (`6.0.6`) | `🟢 Base` | `createdieselgenerators`, `createmetallurgy`, `create-new-age`, `createoreexcavation`, `createrailwaysnavigator`, `createsifter`, `create-stuff-additions`, `create_jetpack`, `createhorsepower`, `createpickywheels`, etc. |
| **Immersive Engineering + Geology** | `10.2.0-183` / `0.8.2` | `🟢 Base` | Incluye `TFC-IE-Crossover` y `AdvancedTFCTech`. |
| **Vehículos / Transporte en HTFC 4** | Varios | `🟢 Base` | `FirmaCivilization`, `alekiNiftyShips`, `immersive_aircraft`, `TFCAstikorCarts`. |
| **Inmersión en HTFC 4** | Varios | `🟢 Base` | `DynamicTreesTFC`, `AmbientSounds`, `weather2` + `TFCWeather`, `tfc_coldsweat`, `SpartanWeaponryTFC`, `FarmersDelightTFC`. |
| **Scripting en HTFC 4** | Varios | `🟢 Base` | `kubejs-forge`, `kubejs-create`, `kubejsadditions`, `CreateTweaker` (`scripts/`). |
| **Optimización en HTFC 4** | Varios | `🟢 Base` | `embeddium-0.3.31`, `oculus-1.8.0`, `modernfix-5.25.2`, `ferritecore-6.0.1`, `entityculling-1.9.5`, `ImmediatelyFast-1.5.3`. |

---

## 2. Estructuras Móviles e Ingeniería (Eje Principal)

| Mod | Estado | Obtenibilidad / Integración | Notas de Compatibilidad |
| :--- | :---: | :--- | :--- |
| **Valkyrien Skies 2 (VS2)** | `🟡 Instalado (2.4.10)` | Revisado en KubeJS | Bajado de `2.4.11` a **`2.4.10`** para eliminar el bug #500 de expulsión al soltar el timón con `Eureka! 1.6.4`. |
| **VS: Eureka! Ships** | `🟠 Requiere ajuste` | Rebalancear recetas con materiales TFC/HTFC4 | **Opción elegida.** Compatible con VS2 `2.4.10+` y Create Big Cannons montados en barcos/dirigibles. Gating por KubeJS para que no rompa el inicio. |
| **VS: Clockwork** | `🔴 Descartado` | — | Descartado por ahora: requiere Create `0.5.1.j` y bajar Create rompería los +15 addons de Create `6.0.6` en HTFC 4. |
| **VS: Trackwork / Tournament / Sails** | `🔵 Por evaluar` | Pendiente | Solo evaluar si tienen build oficial para VS2 `2.4.x` + Create `6.0.6`. |

---

## 3. Realismo, Inmersión y Pequeños Detalles (Aprobados para Prueba)

| Mod | Estado | Origen / Referencia | Notas de Compatibilidad |
| :--- | :---: | :--- | :--- |
| **The Roads More Travelled (TRMT)** | `🟡 Aprobado` | Propuesto por el usuario | Erodea caminos naturalmente al caminar; **soporta terreno de TFC**. |
| **ImmersiveMC** | `🟡 Aprobado (Prueba)` | Propuesto por el usuario | Probar en fase inicial; afecta bloques/contenedores estilo vanilla (no reemplaza knapping/yunques de TFC). |
| **Sound Physics Remastered** | `🟡 Aprobado` | `FarHorizons` / `TFCOptimized` | Reverberación realista en cuevas, barcos y rugidos de dragones. |
| **Presence Footsteps** | `🟡 Aprobado` | `FarHorizons` / `TFAdventure` | Sonidos detallados de pisadas por material. |
| **Simple Voice Chat** | `🟡 Aprobado` | `TFAdventure` | Chat de voz por proximidad para expediciones en barco y cuevas. |
| **TFC QoL (`tfc_support_indicator`, `TFCVesselTooltip`, `TFCWeldButton`, `tfc_food_sync_fix`)** | `🟡 Aprobado` | `FarHorizons` / `AutoTFC` | Mejoras clave de calidad de vida para TFC multijugador. |
| **KubeJS TFC (`kubejs_tfc`)** | `🟡 Aprobado` | `FarHorizons` / `TFAdventure` | Esencial para recetas nativas de TFC (yunque, barril, calentamiento, comida) en KubeJS. |
| **Particular / Waves / Auroras / Stellar View** | `🔵 Por evaluar` | `TFCOptimized` | Detalles visuales extra (opcionales en cliente según rendimiento). |

---

## 4. Magia Oculta y Addons (Ars Nouveau — Aprobados para Prueba)

| Mod | Estado | Obtenibilidad / Integración | Notas de Compatibilidad |
| :--- | :---: | :--- | :--- |
| **Ars Nouveau** | `🟠 Aprobado (Gating)` | Ocultar/gatear acceso inicial con KubeJS | Núcleo de magia compleja y tardía. |
| **TerraFirmaCraft Ars Nouveau Compatibility** | `🟡 Aprobado` | Modrinth / CurseForge | Puente de recetas e integración con TFC 1.20.1. |
| **TFC - Ars Flora Compat** | `🟡 Aprobado` | CurseForge | Generación de *Sourceberries* y *Archwood* según el clima/biomas de TFC. |
| **Ars Elemental** | `🟡 Aprobado` | Escuelas elementales, focos, armaduras, familiares y glifos | Mayor expansión de contenido y profundidad mágica. |
| **Ars Creo** | `🟡 Aprobado (Validar C6)` | Puente directo entre **Create** y **Ars Nouveau** | Permite generar Source con energía rotacional de Create; **verificar compatibilidad exacta con Create 6.0.6 en el primer arranque**. |
| **Starbunclemania** | `🟡 Aprobado` | Convierte Source en fluido (sinergia con tuberías/tanques de Create) | Gran valor logístico y técnico-mágico. |
| **Ars Additions** | `🟡 Aprobado` | Utilidad, almacenamiento y QoL para bases mágicas | Mejora experiencia en multijugador sin bloat. |
| **Not Enough Glyphs** | `🟡 Aprobado` | Amplía glifos de combate, movimiento y utilidad | Da mucha más variedad al diseño de hechizos avanzados. |

---

## 5. Criaturas, Jefes y Exploración (Mods de Alex — Aprobados con Integración Dedicada)

| Mod | Estado | Obtenibilidad / Integración | Notas de Compatibilidad |
| :--- | :---: | :--- | :--- |
| **Ice and Fire: Dragons** + **Ice and Fire - TFC compat** | `🟠 Aprobado (Ajuste)` | Escalar HP/daño en `iceandfire-common.toml` + `config/iceandfire/*.json` | Configurar distancia mínima desde spawn (`3000–4000` bloques) para que sean amenazas lejanas/ocultas. |
| **Alex's Mobs** | `🟠 Aprobado (Ajuste)` | **Coexistencia con fauna TFC** + Biome Modifiers + KubeJS drops/nutrición | No reemplazar ganado/fauna base de TFC (rompería pieles, lana y recetas de HardRock); integrar Alex's Mobs en biomas TFC y dar utilidad TFC a sus drops. |
| **Alex's Caves** | `🟠 Aprobado (Trabajo dedicado)` | Datapack + KubeJS para **filtrar/reemplazar piedra y menas vanilla** + escalado HP | Sinergia nativa con *Alex's Mobs*; dedicar fase propia de worldgen/recetas para no romper la progresión mineral de TFC. |
| **Citadel** | `🟡 Aprobado (Dep.)` | Dependencia obligatoria | Requerido por *Alex's Mobs* y *Alex's Caves*. |
| **Alex's Caves Randoms / Create Alex's Caves Compat** | `🔵 Por evaluar` | Pendiente validar con Create 6.0.6 y TFC | Evaluar después de estabilizar el worldgen base de *Alex's Caves* en TFC. |

---

## 5B. Top Final Añadido (Alta Sinergia — Instalado en `TerraFirmaCraft DEV`)

| Mod | Versión | Estado | Sinergia / Motivo |
| :--- | :--- | :---: | :--- |
| **Occultism** + **Occultism KubeJS** | `1.158.0` / `1.0.0` | `🟠 Instalado (Ajuste)` | Segundo pilar de magia oculta (rituales, espíritus, dimensión de bolsillo). Requiere `SmartBrainLib` + `Modonomicon` (instalados). |
| **CC: Tweaked** + **Advanced Peripherals** | `1.122.0` / `0.7.48r` | `🟢 Instalado` | Computadoras ligeras con integración directa a **Valkyrien Skies 2**, **Create**, **IE** y **Ars Nouveau**. |
| **Relics** + **RAM Compat** + **RAC Compat** | `0.8.0.13` / `0.1.4` / `0.1.3` | `🟠 Instalado (Ajuste)` | Uso progresivo de slots de `Curios` con sinergia directa a **Alex's Mobs** y **Alex's Caves** (`OctoLib` instalado). |
| **L_Ender's Cataclysm** | `3.31` | `🟠 Instalado (Ajuste)` | Jefes épicos de endgame que justifican naves armadas y magia avanzada (`LionfishAPI` instalado). Escalar HP a TFC. |
| **Pufferfish's Skills** + **Pufferfish's Attributes** | `0.19.2` / `attributes` | `🟠 Instalado (Config)` | Progresión por uso de actividades (arco, espada, minería, forja) + rama mágica desbloqueable mediante *Ars Nouveau / Occultism / Botania* y stats/slots de Curios. |
| **Botania** + **MythicBotany** + **Botanical Machinery** | `1.20.1 Forge` | `🟢 Instalado` | Magia botánica oculta en *Twilight Forest* o vía alquimia TFC (Era 2 temprana — Cobre/Bronce). |
| **Critters and Companions** | `2.7.1` | `🟢 Instalado` | Amplía la fauna viva junto a TFC y *Alex's Mobs*. |
| **Waystones** | `14.1.21` | `🟢 Instalado` | 3 rutas mágicas paralelas (`Botania` / `Ars` / `Occultism`) para conectar bases en juego medio sin anular barcos. |
| **Artifacts** + **Reliquified Artifacts** | `9.5.20` / `0.5` | `🟢 Instalado` | Compatibilidad oficial con **Relics** para slots de `Curios` con sistema de niveles y botín variado. |
| **Corail Tombstone** + *RP `Corail Tombstone Redraw`* | `9.1.5` | `🔴 Retirado (Fase A)` | Retirado definitivamente por conflicto con `Corpse` PVP (`only_owner = false`, `force_time = -1`). |
| **TFC Alex's Caves Bridge (`tfc_caves_bridge`)** | `1.0.0` | `🟢 Propio (Instalado)` | Mod puente propio (6 mixins + datapack): genera las 6 cuevas de *Alex's Caves* en el Overworld TFC sin dimensión extra, con microclimas TFC/Cold Sweat y sin menas vanilla. |
| **CBC: Nuclear (`cbc_nukes`)** | `1.0.0` | `🟢 Propio (Instalado)` | Port propio (MIT) de *Actual CBC Nukes* para `Create 6.0.6 + CBC 5.9.1 + Alex's Caves 2.0.2` con receta Endgame TFC. |
| **Villager Recruits** | `1.15.2` | `🟢 Instalado` | Soldados, arqueros, caballería y tripulación con órdenes tácticas reclutables en *The Forgotten Lands* y transportables al Overworld *(retirado addon experimental `village_recruits` TC-214)*. |
| **Villager Workers** + **WorkersTFC** | `1.7.9.1` / `1.2.0` | `🟢 Instalado` | Trabajadores con compatibilidad nativa TFC (`workers` fijado en `1.7.9.1`, validado al 100% contra `workerstfc.refmap.json`). |
| **MCA Reborn** (*Minecraft Comes Alive*) | `7.6.26` | `🟡 Instalado (Prueba)` | Aldeanos con personalidades, diálogos y roles sociales en *The Forgotten Lands* (evaluando fluidez/TPS). |
| **Waystones Teleport Pets** | `1.2` | `🟢 Instalado` | Permite cruzar acompañantes/mascotas por *Waystones*. |
| **LootJS** *(KubeJS Addon)* | `2.13.1` | `🟢 Instalado` | Sanitiza todos los cofres de estructuras (convirtiendo lingotes vanilla a TFC) y anula menas vanilla en *The Forgotten Lands*. |

### Mods evaluados y descartados (para proteger RAM/TPS y coherencia TFC)
- **Spectrum:** Exclusivo de Fabric (riesgo alto con VS2/Create).
- **Tinkers' Construct:** Duplica y compite con toda la metalurgia/forja de TerraFirmaCraft.
- **Forbidden & Arcanus / Mana & Artifice:** Evitar saturar el pack con demasiados sistemas mágicos redundantes; la magia queda enfocada en **Ars Nouveau (+5 addons) + Occultism + Botania (+MythicBotany/Botanical Machinery)**.
- **Corail Tombstone:** Conflicto directo con `Corpse` + `TFC_punishment_for_death` de HTFC 4.
- **Forestry: CE:** Riesgo de conflicto con `DynamicTreesTFC` y duplicación con la apicultura de `FirmaLife` ya presente en HTFC 4.
- **Aether / Born in Chaos:** Reservados por ahora para mantener presupuesto de RAM/TPS bajo control para 6 jugadores en portátil Linux (16 GB RAM).

---

## 6. Optimización Adicional (Sobre lo que ya trae HTFC 4)

> HTFC 4 ya incluye `Embeddium`, `Oculus`, `ModernFix`, `FerriteCore`, `EntityCulling` e `ImmediatelyFast`.

| Mod | Lado | Estado | Notas |
| :--- | :---: | :---: | :--- |
| **Chunky** | Servidor | `🟢 Instalado` | Pre-generación de `minecraft:overworld` (radio `3800`) en Linux antes de abrir a 6 jugadores. |
| **ServerCore** | Servidor | `🟢 Instalado` | Control dinámico de entidades, ticks y vista (`MSPT=38`) para mantener 20 TPS con VS2. |
| **Starlight** | Ambos | `🔵 Por evaluar` | Presente en `FarHorizons` y `TFAdventure`; mejora iluminación/chunks (validar compatibilidad con VS2). |
| **Radium / Canary** | Ambos | `🔵 Por evaluar` | `Canary` está en `TFAdventure`; **probar con cuidado** junto a Valkyrien Skies 2. |
| **Simple Voice Chat** | Ambos | `🟢 Instalado` | Chat de voz por proximidad (`Shift+V`) para expediciones en barco y cuevas. |
