# Análisis de Viabilidad Técnica — Mod Propio `tfc_caves_bridge` (Alex's Caves en el Overworld de TFC)

**Fecha:** 2026-11-30  
**Objetivo:** Eliminar la dimensión extra `custom:deep_caves` (que añade sobrecarga de RAM y tiempos de carga) integrando las 6 cuevas de **Alex's Caves `2.0.2`** directamente en el **Overworld de TerraFirmaCraft `3.2.20`** (`1.20.1` Forge `47.4.13`), manteniendo:
1. Generación subterránea coherente, con distancias ampliadas desde el spawn para proteger la supervivencia inicial.
2. Superficie de TFC 100% intacta (clima, ríos, montañas, capas de roca, océanos de agua salada).
3. Funcionamiento nativo de **Cave Maps**, **Spelunkery Table**, **Cave Tablets** y **Underground Cabins** (sin recetas parche innecesarias).
4. Cero filtración de menas vanilla (`minecraft:ore_*`) hacia la progresión mineral de TFC.

**Veredicto:** **VIABLE (Viabilidad Alta)** con un mod puente ligero de **4–5 Mixins + 1 Datapack** (~300–500 líneas de Java), sin modificar los `.jar` originales de TFC ni de Alex's Caves.

---

## 1. Diagnóstico Real (Código Fuente de `Alex's Caves 2.0.2` y `TFC 1.20.x`)

Inspeccionando el código fuente real clonado en `referencia/fuentes/alexscaves_src` (`v2.0.2`) y `referencia/fuentes/tfc_src` (`1.20.x`), se confirma exactamente por qué hoy no se generan y qué piezas ya son compatibles:

### A. Lo que YA funciona hoy en TFC sin tocar nada
1. **Expansión de `possibleBiomes` (`BiomeSourceMixin` + `CommonEvents.onServerAboutToStart`):**  
   `BiomeSourceMixin` inyecta `BiomeSourceAccessor` en la clase base `net.minecraft.world.level.biome.BiomeSource`. Como `RegionBiomeSource` de TFC hereda de `BiomeSource`, `Alex's Caves` **ya registra** sus 6 biomas en `possibleBiomes` y rellena `resourceKeyMap` en el Overworld al arrancar el servidor (`CommonEvents.java:357-365`).
2. **Cabañas subterráneas (`alexscaves:underground_cabin`):**  
   Se generan en `#minecraft:is_overworld` (confirmado in-game en la captura del playtest) y en `UndergroundCabinStructurePiece.java:66-77` eligen al azar uno de los 6 biomas activos en `BiomeGenerationConfig` para asignar el cofre `chests/underground_cabin_<bioma>` (tablas + mesa).
3. **Mapas de Cueva (`CaveBiomeMapWorldWorker.java:80-97`):**  
   Buscan biomas llamando a `ACBiomeRarity.isQuartInRareBiome(seed, quartX, quartZ)` y luego `source.getNoiseBiome(quartX, quartY, quartZ, sampler)`. Si `RegionBiomeSource.getNoiseBiome` devuelve los biomas de Alex's Caves, **los Cave Maps y `/locate biome` funcionan nativamente**.
4. **Estructuras excavadoras de las 6 cuevas (`AbstractCaveGenerationStructure.java`):**  
   `Ferrocave`, `AcidPit`, `ForlornCanyon`, `OceanTrench`, `DinoBowl` y `CakeCave` excavan las cavernas gigantes durante `GenerationStep.Decoration.RAW_GENERATION`, consultando `biomeSource.getNoiseBiome(...)` y fijando el bioma del subsuelo con `replaceBiomes(...)`.

### B. Los 5 puntos exactos donde chocan `Alex's Caves` y `TFC`

| # | Punto de choque | Causa exacta en el código fuente | Solución en `tfc_caves_bridge` |
|---|---|---|---|
| **1** | **Inyección de biomas (`MultiNoiseBiomeSourceMixin`)** | `Alex's Caves` solo hace Mixin a `MultiNoiseBiomeSource.getNoiseBiome(...)` y usa `Climate.Sampler` vanilla (`continentalness`, `depth`, `temperature`), mientras TFC usa `RegionBiomeSource` (`getNoiseBiome` ignora `quartY` y `sampler`) y `NoopClimateSampler.INSTANCE`. | **Mixin en `RegionBiomeSource` + `ChunkStatus` (o `TFCChunkGenerator.initRandomState`):** guardar `seed` y `dimension`, consultar `ACBiomeRarity.getRareBiomeInfoForQuad(seed, quartX, quartZ)` y evaluar reglas equivalentes usando datos reales de TFC (`quartY` bajo techo subterráneo, `BiomeExtension` oceánica para `Abyssal Chasm` vs continental para las otras 5, y `distance_from_spawn`). |
| **2** | **`TFCChunkGenerator.createBiomes` ignora `quartY`** | En `TFCChunkGenerator.java`, `createBiomes` llama a `customBiomeSource.getBiome(quartX, quartZ)` (2D) en lugar de `getNoiseBiome(quartX, quartY, quartZ, sampler)` (3D), por lo que jamás coloca un bioma solo bajo tierra. | **Mixin en `TFCChunkGenerator.createBiomes`:** redirigir la lambda a `customBiomeSource.getNoiseBiome(quartX, quartY, quartZ, sampler)` para que cada sección `Y` subterránea reciba el bioma de cueva mientras la superficie conserva el bioma TFC intacto. |
| **3** | **Crash seguro en `TFCBiomes.getExtensionOrThrow`** | Solo hay **3 llamadas** en todo TFC (`TFCChunkGenerator.java:348`, `BiomePlacement.java:35`, `VolcanoPlacement.java:67`). En `applyBiomeDecoration`, TFC intenta obtener la `BiomeExtension` de cada bioma del chunk; los 6 biomas de `Alex's Caves` no tienen `BiomeExtension` y lanzarían `NullPointerException`. | **Mixin en `TFCChunkGenerator.applyBiomeDecoration`** (y guardas en `BiomePlacement` / `VolcanoPlacement`): si `TFCBiomes.getExtension(level, biome) == null`, usar directamente `biome.getGenerationSettings().features()` (las features nativas de `Alex's Caves`). Así no crashea **y** se decoran todas las features del mod (árboles antiguos, nodos magnéticos, sirenas, flora abisal, etc.). |
| **4** | **Bloques de suelo/pared (`ACSurfaceRules`)** | `ACSurfaceRules.java` registra sus reglas en `Citadel` (`SurfaceRulesManager.registerOverworldSurfaceRule`), que solo ejecuta `NoiseBasedChunkGenerator`. `TFCChunkGenerator` usa `surfaceManager.buildSurface(...)` propio, por lo que las paredes/suelos fuera de las piezas de estructura quedarían en roca TFC en lugar de `galena`, `radrock`, `guanostone`, `limestone`, `abyssmarine` o `chocolate`. | **Post-paso en `TFCChunkGenerator.buildSurface` (o `applyBiomeDecoration` en `RAW_GENERATION`):** en chunks donde exista un bioma de `Alex's Caves` y solo en los bloques `Y` pertenecientes a ese bioma (debajo de `Y = seaLevel - 24` para cuevas terrestres y bajo el lecho marino en `Abyssal Chasm`), sustituir la roca base TFC expuesta al aire/agua por el bloque temático correspondiente del bioma (`galena`, `radrock`, `coprolith`/`guanostone`, `limestone`, `abyssmarine`, `block_of_chocolate`). |
| **5** | **Menas vanilla y nivel del mar / `OceanTrench`** | Cada JSON de bioma de `Alex's Caves` trae **`24` features `minecraft:ore_*`**. Además, `OceanTrenchStructurePiece` excava desde `OCEAN_FLOOR_WG` usando `Blocks.WATER` / `Blocks.STONE` / `Blocks.DEEPSLATE` y `TFCChunkGenerator.getSeaLevel()` (Y=63, compatible con vanilla). | **Datapack `forge:remove_features`:** eliminar las 24 menas vanilla de los 6 biomas de `Alex's Caves` (manteniendo neodimio, uranio, ámbar, galena, etc.). Para `Abyssal Chasm`, restringirlo a biomas `tfc:deep_ocean` / `tfc:deep_ocean_trench` y verificar transición con agua salada TFC (`tfc:fluid/salt_water`). |

---

## 2. Diseño Recomendado para una Generación Limpia y Sin Lag

### A. Distancias y rareza pensadas para TFC (Progresión por Eras)
Con `ACBiomeRarity` en el Overworld de TFC, se controla exactamente la distancia mínima al origen `(0, 0)` y la separación media:

- **`cave_biome_mean_width`:** `220.0` – `250.0` (en vez de `300.0`, reduce ~35% el número de chunks por cueva y evita picos de generación al explorar).
- **`cave_biome_mean_separation`:** `1800` – `2200` bloques (cuevas verdaderamente raras, coherentes con expediciones en barco/dirigible).
- **`distance_from_spawn` por cueva:**
  - `abyssal_chasm`: `1200` (solo bajo `tfc:deep_ocean` / `tfc:deep_ocean_trench` — accesible en Era 2–3 con barco).
  - `magnetic_caves`: `1600` (continental, bajo `Y <= 16`).
  - `primordial_caves`: `2000` (continental, bajo `Y <= 16`).
  - `candy_cavity`: `2400` (continental, bajo `Y <= 16`).
  - `toxic_caves`: `3000` (continental, bajo `Y <= 8` — Endgame).
  - `forlorn_hollows`: `3000` (continental, bajo `Y <= 8` — Endgame).

### B. Coherencia de `Underground Cabins`, Tablas y Mesa (`Spelunkery Table`)
Al vivir las 6 cuevas en el Overworld de TFC:
- **No hace falta dividir tablas entre dimensiones:** las `Underground Cabins` del Overworld ya existen y pueden entregar de forma natural la **Spelunkery Table**, el **Cave Compendium** y las **6 Cave Tablets** según progresión (o filtrando con `LootJS` si se desea que algunas tablas solo aparezcan a mayor distancia/profundidad).
- Se pueden **retirar** las recetas parche de emergencia de `custom_deep_caves.js` (o dejar solo la de `Spelunkery Table` como respaldo opcional) y **eliminar por completo** `custom:deep_caves` y `custom:abyssal_relic`.
- **Beneficio directo en servidor Linux (16 GB RAM, 6 jugadores):**
  - Una dimensión completa menos cargada en memoria.
  - Cero teletransportes entre dimensiones pesados (`getChunk` síncrono).
  - Un único `Chunky` de pregeneración en `minecraft:overworld` cubre todo (recomendable ampliar el radio de pregeneración a `3500–4000` para cubrir también las primeras cuevas y dragones).

### C. Misiones (`FTB Quests`)
- El capítulo `arcane_expeditions.snbt` deja de depender de `custom:abyssal_relic`: arranca al encontrar la primera **Underground Cabin** / **Spelunkery Table** / **Cave Tablet** en el Overworld.
- Las ramas de `Botania`, `Ars Nouveau` y `Occultism` permanecen ligadas al Overworld y `Twilight Forest` sin forzar una dimensión artificial.

---

## 3. Riesgos Técnicos y Puntos a Validar en Prototipo

| Riesgo | Gravedad | Mitigación |
|---|---|---|
| **Acuíferos y derrumbes TFC (`Collapse`)** dentro de cavernas gigantes | Media | Los bloques de Alex's Caves (`galena`, `radrock`, `limestone`, `guanostone`, `abyssmarine`) no están en `#tfc:can_collapse`, por lo que no derrumban el techo; solo vigilar los bordes donde la cueva toca roca TFC y el techo mínimo (`Y <= 16`, dejando >45 bloques de corteza TFC intacta). |
| **Agua dulce vs `tfc:salt_water` en `Abyssal Chasm`** | Media | `OceanTrenchStructurePiece` rellena la fosa con `Blocks.WATER`; verificar si conviene mapear a `tfc:fluid/salt_water` o aceptar agua dulce profunda en la fosa (los mobs abisales de Alex's Caves chequean `FluidTags.WATER`, etiqueta que `tfc:salt_water` también incluye en TFC). |
| **Compatibilidad de `TFCChunkGenerator.applyCarvers`** | Baja | En `applyCarvers`, TFC consulta `customBiomeSource.getBiome(...)` (2D), por lo que los carvers TFC siguen funcionando igual sin tocar `ACCarverRegistry`. Las cavernas gigantes de Alex's Caves se excavan en `RAW_GENERATION` mediante estructuras, no mediante carvers vanilla. |
| **Colisión de IDs / Mixins con otros mods** | Baja | Solo se tocan clases de `TFC` (`RegionBiomeSource`, `TFCChunkGenerator`, `BiomePlacement`, `VolcanoPlacement`) con `@Inject` / `@Redirect` seguros y sin modificar el `.jar` de `Alex's Caves` ni violar su licencia (el mod puente solo consume clases públicas/API y mixins sobre TFC). |
| **Entorno de compilación local** | Baja | El sistema tiene instalado `Java 26.0.1` en `PATH`; ForgeGradle `5.1.+` para Minecraft `1.20.1` requiere **JDK 17** (`java.toolchain.languageVersion = 17`). Se puede usar el JDK 17 que ya trae CurseForge/Minecraft o descargar Eclipse Temurin 17 portable para compilar el `.jar`. |

---

## 4. Plan de Implementación Sugerido (Fases Cortas)

1. **Fase M1 — Esqueleto Gradle + Mixins mínimos (`tfc_caves_bridge-1.0.0.jar`):**
   - Proyecto Forge `1.20.1-47.4.13` con `compileOnly` de `TerraFirmaCraft-3.2.20` y `alexscaves-2.0.2` (tomando los `.jar` locales de `mods/` como `flatDir`).
   - Implementar los 4 mixins: `RegionBiomeSourceMixin`, `TFCChunkGeneratorMixin` (`createBiomes` + `applyBiomeDecoration` + reemplazo de roca de pared/suelo), `BiomePlacementMixin` y `VolcanoPlacementMixin`.
2. **Fase M2 — Datapack de limpieza y configuración:**
   - `forge:remove_features` para las 24 menas vanilla en los 6 biomas de `Alex's Caves`.
   - Actualizar `config/alexscaves_biome_generation/*.json` a `"dimensions": ["minecraft:overworld"]` y distancias ampliadas (`1200–3000`).
3. **Fase M3 — Validación In-Game (mundo nuevo):**
   - Verificar `0` crashes al generar chunks (`TFCBiomes.getExtensionOrThrow`).
   - Probar `/locate biome alexscaves:<los 6>`, **Cave Map** real en mano, **Underground Cabin** con tablas, y que la superficie TFC sobre cada cueva esté 100% intacta.
   - Comprobar FPS/TPS con `Spark` explorando una cueva.
4. **Fase M4 — Limpieza final:**
   - Retirar `custom:deep_caves`, `custom:abyssal_relic` y actualizar `arcane_expeditions.snbt` + `build_dist.py` (`servidor_linux`, `cliente_estandar`, `cliente_lite`).
