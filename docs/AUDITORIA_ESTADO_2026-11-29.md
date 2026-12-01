# Auditoría de Estado — 2026-11-29

**Instancia viva:** `C:\Users\manuel\curseforge\minecraft\Instances\TerraFirmaCraft DEV`
**Workspace:** `C:\Users\manuel\Downloads\ModsMinecraft` (documentación y artefactos, **no** la instancia completa)
**Alcance de esta ronda:** teclas + shaders + instancia. El resto se documenta como hallazgo, sin tocar todavía.

> Esta ronda **solo modificó keybinds** (`options.txt`, `config/defaultoptions/options.txt`,
> `config/defaultoptions/keybindings.txt` y la línea de shaders de otras 3 instancias).
> No se tocaron scripts, datapacks, resource packs ni mundos.

---

## 0. Resumen ejecutivo

| Tema | Estado | Evidencia |
| :--- | :--- | :--- |
| Instancia correcta | ✅ Confirmado | `minecraftinstance.json` → `lastPlayed = 2026-11-29T15:01:16Z` |
| `K` = Skills / `F8` = Shaders | ✅ Corregido y verificado | `options.txt` guardado a las 11:27 con `f8` |
| Colisiones de mundo | ✅ Corregidas (5 keybinds) | Ver §2.3 |
| Otras 3 instancias con `K` | ✅ Normalizadas a `F8` | Ver §2.4 |
| Reliquia abisal | ⚠️ Funcionó antes; no hay uso en `Prueba misiones` | Ver §3 |
| Traducciones | ⚠️ Cobertura parcial + bug `**` | Ver §4 |
| Quest book en español | ❌ No se traduce con los archivos actuales | Ver §4.4 |
| Alex's Mobs traducido | ❌ No existe `assets/alexsmobs` | Ver §4.5 |
| Mensajes `Press H` / `Press U` | ❓ Sin identificar | Ver §5 |
| Estructuras de Cataclysm | ❌ Datapack mal formado y no instalado | Ver §6 |

---

## 1. Instancia y alcance

- La instancia usada más recientemente es **`TerraFirmaCraft DEV`**:
  - `minecraftinstance.json` → `lastPlayed = 2026-11-29T15:01:16Z` (10:01 COT).
  - `logs/latest.log` → sesión `10:00:59` a `11:44:14`.
  - `options.txt` → guardado a las **11:27:46**, dentro de esa sesión.
- Otras instancias y su último uso:
  - `HardRock TerraFirmaCraft 4 - realistic extreme survival hardcore` → `2026-11-22` (tenía `K`).
  - `TerraFirma Rebirth 2` → nunca (tenía `K`).
  - `TerraFirmaCraft Optimized (TFC)` → nunca (tenía `K`).
  - Las demás → `0001-01-01` (nunca).
- El repo `ModsMinecraft` solo tiene el commit `193ba92`; los cambios reales del modpack **no están versionados como unidad**.

---

## 2. Teclas y shaders

### 2.1. Diagnóstico

- Oculus registra `iris.keybind.toggleShaders` con **código 75 = `K`** por defecto
  (confirmado descompilando `net.irisshaders.iris.Iris` → `onEarlyInitialize`).
- `options.txt` lo sobrescribe correctamente:
  - `key_iris.keybind.toggleShaders:key.keyboard.f8`
  - `key_iris.keybind.reload:key.keyboard.f7`
  - `key_iris.keybind.shaderPackSelection:key.keyboard.f9`
  - `key_key.puffish_skills.open:key.keyboard.k`
- `config/defaultoptions/keybindings.txt` también tiene `f8` para shaders y `k` para Skills.
- El log confirma que *Default Options* aplica los keybinds al arrancar:
  `[10:03:25] Loaded default options for keymappings`.
- **Conclusión:** en `TerraFirmaCraft DEV` el `K` de shaders ya estaba eliminado. El riesgo real
  eran las otras 3 instancias y las colisiones de teclas.

### 2.2. Por qué pudo seguir viéndose `K`

1. Se lanzó una instancia distinta (las otras 3 tenían `K`).
2. La sesión donde se vio el fallo era anterior al cambio de las 11:27.
3. Un `Reset Keybinds` en `Controls` devuelve el default de Oculus (`K`) si el archivo de defaults no está bien.

Para cubrir los tres casos se normalizaron también las otras instancias.

### 2.3. Colisiones corregidas

Se aplicaron en los tres archivos:

| Keybind | Antes | Ahora | Por qué |
| :--- | :--- | :--- | :--- |
| `key.create_sa.flying` | `Espacio` | `Ctrl+J` | Saltar + jetpack a la vez |
| `pneumaticcraft.boots.jet_boots` | `Espacio` | `Ctrl+K` | Saltar + jet boots a la vez |
| `mekanism.key_boost` | `LCtrl` | `Ctrl+L` | Correr + boost a la vez |
| `mekanism.description` | `Shift+N` | `Ctrl+N` | Desactivar voz + descripción |
| `create.keyinfo.toolmenu` | `Alt` | `Alt+T` | Toolbelt y tool menu abrían juntos |

### 2.4. Instancias normalizadas

Se cambió `key_iris.keybind.toggleShaders` de `key.keyboard.k` a `key.keyboard.f8` en:

- `HardRock TerraFirmaCraft 4 - realistic extreme survival hardcore\options.txt`
- `HardRock TerraFirmaCraft 4 - realistic extreme survival hardcore\config\defaultoptions\keybindings.txt`
- `TerraFirma Rebirth 2\options.txt`
- `TerraFirmaCraft Optimized (TFC)\options.txt`
- `TerraFirmaCraft Optimized (TFC)\config\defaultoptions\keybindings.txt`

Verificación global: **ninguna** línea `key_iris.*` con `keyboard.k` en ninguna instancia.

### 2.5. Colisiones que quedan (y por qué son seguras)

Todas son de **GUI** o combinaciones **intencionales**:

| Tecla | Keybinds | Veredicto |
| :--- | :--- | :--- |
| `A` | `jei.bookmark` + `left` | JEI solo en GUI |
| `LShift` | `sneak` + `relics.research_relic` + `walljump` + detalles Jade/Mekanism | Intencional (held) |
| `R` | `recruits.command_screen_key` + `jei.showRecipe` | Mundo vs GUI |
| `U` | `ars_nouveau.selection_hud` + `jei.showUses` | Mundo vs GUI |
| `W` | `forward` + `ponder` | Ponder solo en GUI |
| `Click Izq` | `attack` + `createbigcannons.fire_controlled_cannon` + JEI | Contextual / GUI |
| `Click Der` | `use` + `immersiveengineering.railgunZoom` + JEI | Contextual / GUI |
| `Click Medio` | `pickItem` + `inventoryessentials.sort_inventory` + JEI | Mundo vs GUI |
| `Ctrl+Click Izq` | `inventoryessentials.single_transfer` + JEI | Solo GUI |
| `Shift+Click Izq` | `inventoryessentials.screen_bulk_drop` + JEI | Solo GUI |

### 2.6. Cómo verificar en el cliente

1. Abrir `Options → Controls → Oculus` y confirmar:
   - Toggle Shaders = **F8**
   - Shaderpack Selection = **F9**
   - Reload Shaders = **F7**
2. Abrir `Options → Controls → Pufferfish's Skills` y confirmar `K`.
3. En mundo, pulsar `K`: debe abrir Skills y **no** cambiar shaders.
4. Pulsar `F8`: debe alternar shaders.
5. Si algo falla, revisar que se lanzó **TerraFirmaCraft DEV** (no HardRock 4).

---

## 3. Reliquia abisal (`custom:abyssal_relic`)

### 3.1. Confirmado

- `kubejs/server_scripts/custom_deep_caves.js` carga con **0 errores** (`logs/kubejs/server.log`).
- La dimensión existe y se carga:
  - `kubejs/data/custom/dimension/deep_caves.json`
  - `kubejs/data/custom/dimension_type/deep_caves.json`
  - `custom:deep_caves` aparece cargada en `Prueba misiones`.
- **Funcionó antes:** `prueba 3` y `prueba 4` tienen `dc_ret_*` en playerdata y región `.mca`
  de `custom:deep_caves` (26 y 44 archivos).
- La lógica del script:
  - Registra receta.
  - `ItemEvents.rightClicked` guarda `dc_ret_*`.
  - Teletransporta a `custom:deep_caves`.
  - Permite volver.

### 3.2. El caso `Prueba misiones`

- No hay `abyssal_relic` en el inventario del jugador.
- No hay datos `dc_ret_*`.
- No hay región `.mca` de `custom:deep_caves`.
- **No hay evidencia de que se haya usado en ese mundo.**

### 3.3. Hipótesis a probar

1. **Obtención:** el ítem no está en el inventario; puede faltar la receta o el jugador no lo crafteó.
2. **Uso:** si se usa y no pasa nada, capturar el mensaje exacto del chat.
3. **Retorno:** si teletransporta pero no vuelve, revisar `dc_ret_*` y la dimensión de origen.
4. **Permisos/GameMode:** confirmar que no es espectador/aventura.

### 3.4. Prueba mínima recomendada

1. Entrar a `Prueba misiones`.
2. `/give @s custom:abyssal_relic`.
3. Usar con click derecho y anotar:
   - ¿Se abre GUI, se consume, aparece mensaje?
   - ¿Cambia de dimensión?
   - ¿Guarda `dc_ret_*` en `playerdata`?
4. Repetir el uso para volver.

---

## 4. Traducciones

### 4.1. Integridad del resource pack

- `resourcepacks/TFC_Custom_Guias_ES/pack.mcmeta` es UTF-8 válido:
  - `C2 A7` = `§`
  - `C3 B1` = `ñ`
- El `��` que se veía en consola era un artefacto de codificación de la terminal, **no** corrupción.
- El pack está activo en `options.txt` de DEV, pero **no** en `config/defaultoptions/options.txt`.
- El idioma del juego es `en_us`.

### 4.2. Bug real de Immersive Engineering

- Archivo: `assets/immersiveengineering/lang/en_us.json`
- Clave: `manual.immersiveengineering.update`
- Valor actual: `"§l**Registro de cambios**§r"`
- Corrección: quitar los `**` literales → `"§lRegistro de cambios§r"`.
- Revisar el resto de manuales por el mismo patrón (`**`, `__`, `~~`).

### 4.3. Cobertura actual

| Mod | Traducido | Total | Faltan |
| :--- | ---: | ---: | ---: |
| Immersive Engineering (manuales) | 74 | 84 | 10 |
| Alex's Caves | 52 | 68 | 16 |
| TFC Field Guide (jar base) | 11 | 74 | 63 |
| Create Ponder | 1052 | 1052 | 0 |

Manuales IE que faltan:
`accumulators`, `chemicals`, `clinker_brick`, `dyes`, `electromagnet`, `glider`, `plastic`,
`redstone_acid`, `slag`, `villagers`.

Entradas Alex's Caves que faltan (16), incluyendo:
`candy_cavity/*`, `primordial_caves/atlatitan`, `primordial_caves/luxtructosaurus`,
`toxic_caves/tremorzilla`.

Libros TFC/addons sin cubrir:
- Firmalife: 31 entradas.
- TFC-IE: 13.
- AdvancedTFCTech: 5.
- TFCBetterBlastFurnace: 1.
- tfcchannelcasting: 2.
- workerstfc: 2.

Cobertura de `lang/en_us.json` por mod (claves del jar que faltan en el pack):

| Mod | Pack | Jar | Faltan |
| :--- | ---: | ---: | ---: |
| ars_nouveau | 344 | 1532 | 1188 |
| botania | 1095 | 3492 | 2398 |
| create | 1101 | 3369 | 2268 |
| immersiveengineering | 235 | 1405 | 1191 |
| occultism | 963 | 1685 | 722 |
| tombstone | 346 | 1189 | 843 |

### 4.4. Quest book

- Los capítulos de la instancia están **hardcodeados en inglés**.
- Solo dos capítulos usan claves:
  - `arcane_expeditions.snbt` → 23 referencias `{ftbquests.tfcc...}`
  - `transport.snbt` → 10 referencias
- Esas claves existen en `kubejs/assets/kubejs/lang/en_us.json`.
- El pack **no incluye `assets/ftbquests`**, así que el quest book no se traduce solo con lo actual.
- FTB Quests resuelve `{clave}` vía `TextComponentParser` (confirmado en `ftb-library`), pero hay que
  decidir entre:
  1. Editar los `.snbt` a español directo, o
  2. Añadir `assets/ftbquests/lang/es_es.json` + forzar idioma, o
  3. Migrar los textos a claves `{...}` y traducirlas en el pack.

### 4.5. Alex's Mobs

- **No existe** `assets/alexsmobs` en el resource pack.
- El libro y los textos de Alex's Mobs siguen en inglés.
- Requiere crear el namespace y traducir al menos el libro de Alex's Mobs.

---

## 5. Libros esenciales y mensajes iniciales

- Los textos `Press H for the tutorial` y `Press U to set up` **no aparecen** en:
  - ningún `assets/*/lang/en_us.json` de los jars,
  - `config/`,
  - `kubejs/`.
- Hipótesis:
  1. Los genera un mod en runtime (FancyMenu / Drippy Loading Screen / tutorial propio).
  2. Están dentro de una clase `.class` o de un archivo comprimido anidado.
  3. Pertenecen a un mod que no está en `mods/` (paquete de servidor).
- Pendiente: buscarlos en `.class` y en los jars de FancyMenu/Drippy, y añadirlos a la lista de traducción.

---

## 6. Estructuras de Cataclysm

### 6.1. Confirmado

- El jar `L_Enders_Cataclysm-3.31.jar` trae:
  `data/cataclysm/tags/worldgen/biome/has_structure/*` con **biomas vanilla**.
- El datapack del proyecto los redefine a **biomas TFC/Alex's Caves válidos**:
  - 8 tags `has_structure` + 3 de spawn.
  - Verificados contra 36 biomas válidos: **todas las referencias existen**.
- Pero `datapack_cataclysm`:
  - **No tiene `pack.mcmeta`.**
  - Usa layout incorrecto: `tags/...` y `worldgen/...` en la raíz en vez de `data/cataclysm/...`.
- `datapacks/cataclysm` es una copia incompleta: **no tiene `has_structure`**.
- `datapack_cataclysm/worldgen/structure/amethyst_nest.json` existe, pero **no se encontró su `structure_set`**.
- **Ningún save tiene instalados los datapacks del proyecto**; solo aparece `additional_placements_generated_tags`.

### 6.2. Corrección necesaria

1. Crear `pack.mcmeta` con `pack_format` correcto para 1.20.1 (`15`).
2. Mover todo a `data/<namespace>/...`:
   - `data/cataclysm/tags/worldgen/biome/has_structure/...`
   - `data/cataclysm/worldgen/structure_set/...`
3. Instalar el datapack globalmente (`config/openloader/data/` o `datapacks/` del mundo).
4. Probar con `/locate structure cataclysm:<estructura>` en un mundo nuevo.

---

## 7. Pendientes priorizados

| Prioridad | Tarea | Archivo / zona |
| :---: | :--- | :--- |
| 1 | Validar en cliente que `K` no toca shaders y `F8` sí | `Controls` |
| 2 | Corregir `**Registro de cambios**` de IE | `assets/immersiveengineering/lang/en_us.json` |
| 3 | Reproducir la reliquia en `Prueba misiones` | `custom_deep_caves.js` + mundo |
| 4 | Decidir mecanismo de traducción del quest book | `.snbt` o `assets/ftbquests/lang` |
| 5 | Traducir Alex's Mobs y huecos de Field Guide/IE/Alex's Caves | resource pack |
| 6 | Localizar `Press H` / `Press U` | jars / `.class` |
| 7 | Reestructurar e instalar datapacks de Cataclysm | `datapack_cataclysm` |
| 8 | Añadir el resource pack a `defaultoptions` | `config/defaultoptions/options.txt` |

---

## 8. Archivos de referencia

- `C:\Users\manuel\curseforge\minecraft\Instances\TerraFirmaCraft DEV\options.txt`
- `...\config\defaultoptions\options.txt`
- `...\config\defaultoptions\keybindings.txt`
- `...\config\oculus.properties`
- `...\resourcepacks\TFC_Custom_Guias_ES\pack.mcmeta`
- `...\resourcepacks\TFC_Custom_Guias_ES\assets\immersiveengineering\lang\en_us.json`
- `...\resourcepacks\TFC_Custom_Guias_ES\assets\immersiveengineering\manual\en_us\`
- `...\config\ftbquests\quests\chapters\`
- `...\kubejs\server_scripts\custom_deep_caves.js`
- `...\kubejs\data\custom\dimension\deep_caves.json`
- `...\logs\kubejs\server.log`
- `C:\Users\manuel\Downloads\ModsMinecraft\datapack_cataclysm\`
- `C:\Users\manuel\Downloads\ModsMinecraft\datapack_custom\`
- `C:\Users\manuel\Downloads\ModsMinecraft\ftbquests_chapters\`

---

## 9. Respaldos

Antes de editar los keybinds se guardó una copia en:

`C:\Users\manuel\AppData\Local\Temp\opencode\tfc-keybinds-backup-20261129-145632\`

Contiene `options.txt`, `defaultoptions-options.txt` y `keybindings.txt` originales.
