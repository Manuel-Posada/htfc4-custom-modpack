# Auditoría del Playtest en Supervivencia (2026-11-29)

**Instancia auditada (solo lectura):** `C:\Users\manuel\curseforge\minecraft\Instances\TerraFirmaCraft DEV` (`1.20.1`, `forge-47.4.13`, `380` mods)  
**Fuente:** Notas reales de partida en supervivencia + **14 capturas de pantalla** + inspección técnica directa de archivos locales, configs, `IaFTFC` y ecosistema `1.20.1`  
**Alcance actual:** Diagnóstico, organización punto por punto, análisis de viabilidad y propuestas técnicas **sin modificar todavía la instancia de juego**, para decidir antes de trazar el plan maestro de implementación.

---

## Índice Rápido de los 12 Puntos Auditados

1. [Sistema RPG profundo de habilidades, XP por acciones y sinergias cruzadas (Skills + FirstAid + Peso)](#1-sistema-rpg-profundo-de-habilidades-xp-por-acciones-y-sinergias-cruzadas)
2. [Error de formato en Quests (`& `), inmersión sin nombres de mods y comparativa con otros modpacks (Capturas 5 y 6)](#2-error-de-formato-en-quests-inmersión-sin-nombres-de-mods-y-comparativa)
3. [Progresión demasiado temprana de Waystones en el libro de misiones (Captura 7)](#3-progresión-demasiado-temprana-de-waystones)
4. [Auditoría de desbloqueo de slots de inventario (`InventoryFree`) y `Curios` (Captura 8)](#4-auditoría-de-desbloqueo-de-slots-y-curios)
5. [Guía de TFC (`Field Guide`) ausente en inventario y sin crafteo (Captura 9)](#5-guía-de-tfc-field-guide-ausente-en-inventario-y-sin-crafteo)
6. [Recuperar el knapping clásico 5x5 de TFC frente a golpear rocas (`tfc_stone_tools`, Captura 10)](#6-recuperar-el-knapping-clásico-5x5-de-tfc)
7. [Jabalíes (`Boar`) sueltan `Pig Carcass` y no dan piel al cortar en mundo (Captura 11)](#7-jabalíes-sueltan-pig-carcass-y-sin-piel-al-cortar)
8. [Estructuras de `Cataclysm` en biomas erróneos, `Ghost` de `Ice and Fire` en Día 1 y auditoría global de spawns (Capturas 1, 2, 12 y 13)](#8-zonas-de-spawn-cataclysm-ice-and-fire-y-auditoría-global)
9. [Conflicto activo de muerte: `Corail Tombstone` vs `Corpse` (Capturas 1 y 2)](#9-conflicto-activo-de-muerte-corail-tombstone-vs-corpse)
10. [Bug del menú de logros con pestañas verticales (`BetterAdvancements`, Captura 14)](#10-bug-del-menú-de-logros-betteradvancements)
11. [Quejas conocidas de la comunidad sobre HardRock TFC 4 + Análisis técnico de `IaFTFC`](#11-quejas-de-la-comunidad-sobre-hardrock-tfc-4-y-análisis-de-iaftfc)
12. [Viabilidad de addons agrícolas y de flora en `1.20.1 Forge` + `HTFC 4`](#12-matriz-de-viabilidad-de-addons-agrícolas-y-de-flora)

---

## 1. Sistema RPG profundo de habilidades, XP por acciones y sinergias cruzadas

### Visión solicitada (Capturas 3 y 4)
- **Ramas más personalizadas y profundas:** Que las habilidades escalen de forma orgánica y útil durante decenas de horas en supervivencia, con sinergias numéricas coherentes entre ramas distintas.
- **Ejemplo base de combate / atributos derivados:**
  - Una habilidad de combate sin armas que sume daño directo a puños (p. ej. `+0.25` de daño con los puños por nivel) y aporte además una fracción escalable del daño melee extra acumulado hacia armas como espadas y hachas: `+(daño melee extra de habilidades) * multiplicador_escalable` (p. ej. `0.1` en nivel 1, subiendo con rangos superiores).
  - Simulacro de atributos RPG interconectados:
    - **Fuerza:** aumenta daño cuerpo a cuerpo y **capacidad de carga** (peso TFC).
    - **Resistencia / Constitución:** reduce daño recibido de forma balanceada y **aporta también capacidad de carga**.
- **Progresión por uso real (XP orgánica por rama):**
  - Talar árboles otorga XP en la rama de **Tala / Carpintería** (y aporta una pequeña fracción o sinergia hacia **Fuerza**).
  - Usar vendas/emplastos/medicina otorga XP en **Primeros Auxilios** (reduciendo tiempos/penalizaciones y mejorando la eficiencia de curación).
- **Maestría progresiva en Primeros Auxilios por extremidad (Captura 4):**
  - Que curar reiteradamente una parte del cuerpo (p. ej. cabeza, torso, brazos, piernas, pies) mejore automáticamente la recuperación de esa extremidad concreta —e incluso con ciertos ítems médicos— mientras transfiere un pequeño beneficio al resto de extremidades, simulando un progreso RPG orgánico y no rígido.

### Análisis de viabilidad técnica en `1.20.1` (`Pufferfish's Skills 0.19.2` + `Attributes 0.8.4` + `FirstAid 1.1` + `KubeJS`)

| Mecánica | Viabilidad | Cómo funciona técnicamente | Límite honesto / Matiz técnico |
| :--- | :--- | :--- | :--- |
| **XP automática por acciones reales en múltiples ramas** | **100% Viable** | `puffish_skills` soporta `experience.json` propio por categoría (`break_block`, `kill_entity`, `deal_damage`, `craft_item`, `heal`). Para acciones específicas de TFC/magia/medicina, `KubeJS` escucha eventos (`BlockEvents.broken`, `EntityEvents.death`, `PlayerEvents.crafted`, ticks/ítems médicos) y ejecuta `/puffish_skills experience add` (o mediante el mod puente `KubeJS Pufferfish Skills` si se añade). | Conviene dosificar con *cooldown*/anti-spam para evitar farmeo artificial (p. ej. colocar y picar el mismo bloque). |
| **Atributos base (`Fuerza`, `Resistencia`, daño, alcance, armadura, velocidad, mana)** | **100% Viable** | `puffish_attributes-0.8.4-1.20-forge.jar` + atributos de Forge/TFC/Ars/Curios en `definitions.json`. | El sistema actual (`combat_marksman` 29 nodos, `crafts_survival` 28, `arcane_paths` 24) es estático y solo da XP genérica; hay que dividirlo en ramas especializadas con fuentes de XP propias. |
| **Multiplicadores cruzados y bonos de carga/peso (`Fuerza` + `Resistencia` -> carga y armas)** | **100% Viable** | Un script de servidor en `KubeJS` (ej. `custom_rpg_synergies.js`) calcula periódicamente o al subir de rango la suma de nodos/niveles de cada categoría del jugador y aplica `AttributeModifier`s dinámicos (daño adicional con armas blancas/hachas proporcional al bono desarmado, reducción porcentual de daño entrante en `EntityEvents.hurt`, y mitigación de la penalización `Overburdened` de TFC / `tfc_curios_weight-1.0.0.jar`). | Requiere vigilar cuidadosamente la escala de `1000 HP` de TFC y `FirstAid` para que las reducciones de daño no rompan el balance frente a jefes o caída. |
| **Curación y maestría progresiva por extremidad (`FirstAid`)** | **85–90% Viable vía KubeJS (10% requeriría Mixin)** | En `KubeJS` se puede detectar el uso de vendas/emplastos/morfina (`firstaid:bandage`, `plaster`, etc.), registrar en `player.persistentData` contadores de maestría por extremidad (`head`, `body`, `arms`, `legs`, `feet`) + un % de transferencia cruzada al resto, y otorgar: curación adicional escalada, aceleración de ticks de regeneración médica, probabilidad de conservar el consumible, mitigación de efectos negativos por lesión (fatiga/lentitud/ceguera) y absorción temporal. | **Límite exacto verificado:** `FirstAid 1.1` lee la duración de aplicación (*apply time*) de forma global desde `defaultconfigs/firstaid-server.toml`, **no** por jugador ni por extremidad y sin eventos Forge nativos para cambiar la barra de tiempo por extremidad. Lograr que literalmente la barra de vendaje tarde menos segundos según el jugador y parte del cuerpo exigiría un **micro-mod Forge (Mixin)** o ajustar el global en `firstaid-server.toml` y compensar por jugador con eficacia/velocidad de ticks curativos en `KubeJS`. |

### Propuesta de arquitectura de ramas RPG interconectadas (para el futuro plan)

| Rama Propuesta | Fuentes Principales de XP | Beneficio Directo | Sinergia Cruzada hacia Otras Ramas |
| :--- | :--- | :--- | :--- |
| **1. Artes Marciales y Fuerza Bruta** | Combate cuerpo a cuerpo (puños/armas), talar, picar piedra | `+Daño sin armas`, aturdimiento, derribo, `+Capacidad de carga` | Aporta `+(Daño melee extra) * factor` a **Armas Blancas/Hachas** y un pequeño % a **Resistencia** |
| **2. Esgrima, Hacha y Asta** | Daño/bajas con espadas, jabalinas, mazas, hachas TFC | Daño cortante/perforante, velocidad de ataque, penetración de armadura | Retroalimenta **Fuerza** y mejora eficiencia al despiezar |
| **3. Puntería y Artillería** | Arcos, ballestas, jabalinas arrojadas, cañones | Daño a distancia, velocidad de proyectil, recarga | Pequeña bonificación de precisión crítica y alcance táctico |
| **4. Vigor y Resistencia** | Recibir daño sobrevivido, correr con peso, nadar, minar profundo | Mitigación de daño, vida por extremidad (`FirstAid`), `+Capacidad de carga`, tolerancia térmica | Sube el techo efectivo de carga combinado con **Fuerza** |
| **5. Primeros Auxilios y Cirugía de Campo** | Aplicar vendas, emplastos, cataplasmas, morfina | Curación ampliada, probabilidad de no gastar venda, resistencia a sangrado/efectos; maestría por extremidad + transferencia cruzada | Reduce el impacto de fracturas/debilidad en combate y carga |
| **6. Silvicultura y Carpintería** | Talar troncos, serrar tablones, tallar madera, carbón vegetal | Velocidad de tala, ahorro de durabilidad en hachas/sierras, rendimiento de madera | Otorga XP secundaria y un bono pequeño a **Fuerza / Carga** |
| **7. Prospección y Metalurgia** | Prospección, minería, fundición, forja en yunque | Velocidad de picado, calidad/resistencia al calor en forja, fortuna controlada en vetas | Pequeño aporte a **Fuerza** y **Resistencia al fuego** |
| **8. Agronomía y Cocina** | Cultivar, cosechar, fertilizar, cocinar en olla/fogón/horno | Velocidad de cosecha, frescura/saturación extra, menos pérdida de nutrientes | Mejora recuperación pasiva de salud (en sinergia con **Primeros Auxilios**) |
| **9. Ingeniería y Navegación** | Construir mecanismos Create/IE, ensamblar/pilotar naves | Alcance de bloque, resistencia a caídas/explosiones en talleres, eficiencia en herramientas | Pequeña sinergia defensiva con **Vigor** y precisión con **Artillería** |
| **10. Sendas Arcanas *(Oculta)*** | Uso de Botania, Ars Nouveau, Occultism, Waystones, reliquias | Maná máximo, regeneración de maná, reducción de coste, slots `Curios` (`ring`, `bracelet`, `charm`) | Potencia daño elemental/mágico y resistencia mágica |

---

## 2. Error de formato en Quests, inmersión sin nombres de mods y comparativa

### A. Causa raíz exacta del error rojo en FTB Quests (Captura 5)
En la Captura 5 se observa el título del capítulo `arcane_expeditions.snbt` roto en rojo con:
`Invalid formatting! You must escape whitespace after & with \&!`

- **Causa exacta verificada:** FTB Quests (`TextComponentParser`) interpreta el carácter `&` como prefijo de código de color/formato (`&a`, `&l`, etc.). Cuando hay `& ` (ampersand seguido de espacio o carácter no válido), el parser lanza el error rojo.
- **Auditoría en `resourcepacks/TFC_Custom_Base_EN/assets/kubejs/lang/en_us.json`:** Se encontraron exactamente **12 claves con `& ` sin escapar** (mientras que `TFC_Custom_Guias_ES` tiene **0**):
  1. `ftbquests.tfcc.exp.chapter_title` -> `"Forgotten Lands & Hidden Magic"` *(exactamente la visible en la Captura 5)*
  2. `ftbquests.tfcc.exp.ars.title` -> `"Path II: Source & Ars Nouveau"`
  3. `ftbquests.tfcc.exp.ars.desc` -> conteniendo `&` sin escapar
  4. `ftbquests.tfcc.exp.occultism.title` -> `"Path III: Occultism & Spirits"`
  5. `ftbquests.tfcc.exp.npcs.title` -> `"Villages, Recruits & WorkersTFC"`
  6. `ftbquests.tfcc.transport.hull.title` -> `"Buoyancy, Ballast & Anchors"`
  7. `ftbquests.tfcc.transport.balloon.title` -> `"Airships & Sky Fortress"`
  8. `skills.tfcc.cat.combat` -> `"Combat & Marksmanship"`
  9. `skills.tfcc.cat.crafts` -> `"Crafts & Survival"`
  10. `skills.tfcc.combat.ballistics.title` -> `"Crossbow & Musket Ballistics"`
  11. `skills.tfcc.combat.tamed.title` -> `"Companion & Recruit Bond"`
  12. `skills.tfcc.crafts.axe.title` -> `"Timber & Earthworks"`
- **Regla preventiva:** Reemplazar `& ` por `"and"` / `"y"` o `\& ` en `TFC_Custom_Base_EN` y añadir validación regex automática antes de empaquetar traducciones.

### B. Regla de inmersión: eliminar nombres de mods en misiones (Captura 6)
En la Captura 6 aparece `"Valkyrien Skies: Ship Helm"`. El usuario pidió que **no se mencione el nombre de los mods** dentro de las misiones para no romper la inmersión.

Conteo exacto detectado hoy en `ftbquests.*` dentro de `TFC_Custom_Base_EN/assets/kubejs/lang/en_us.json`:
- `TFC` (`38`), `Create` (`32`), `Mekanism` (`7`), `TerraFirmaCraft` (`5`), `Firmalife` (`5`), `Occultism` (`4`), `Recruits` (`3`), `Twilight Forest` (`3`), `Ars Nouveau` (`2`), `Botania` (`2`), `WorkersTFC` (`2`), `Tombstone` (`2`), `Valkyrien Skies` (`1`), `Alex's Caves` (`1`), `Cataclysm` (`1`), `Corail` (`1`), `Ad Astra` (`1`), `Cold Sweat` (`1`), `Farmer's Delight` (`1`).

**Acción para el plan:** Reescribir títulos y descripciones (tanto en `EN` como en `ES`) usando términos inmersivos *in-universe* (p. ej. `"Timón de Navío"`, `"Ingeniería Cinética"`, `"Alquimia de Maná"`, `"Artes de Invocación"`, `"Tierras Crepusculares"`, `"Guía de Campo"`), conservando únicamente `[Nombres de Ítem]` entre corchetes para facilitar búsqueda en JEI.

### C. Comparativa de calidad con otros modpacks referentes
Antes de dar por cerrado el libro de misiones, planificar una auditoría estructural de extremo a extremo comparando con `HardRock TFC 4`, `TerraFirmaGreg`, `TerraFirmaAdventure` y `All The Mods 9`:
- Verificar que **todas** las dependencias (`dependencies`), requisitos (`min_required_tasks`), iconos, recetas referenciadas y recompensas funcionen sin bloqueos.
- Asegurar guías claras y completas para las líneas añadidas (navegación, cañones, magia escalonada, dimensión *The Forgotten Lands*, reclutas/trabajadores, jefes, reliquias y agricultura avanzada).

---

## 3. Progresión demasiado temprana de Waystones (Captura 7)

- **Diagnóstico exacto:** En `config/ftbquests/quests/chapters/transport.snbt` (líneas `497–519`, ID `40161AE21F68D74D`), la misión `{ftbquests.tfcc.transport.waystone.title}` (que solicita `waystones:warp_stone` y `waystones:waystone`) cuelga directamente de `dependencies: ["1BC79A402028CFA7"]` —el nodo raíz inicial (*Inventory*) de toda la progresión.
- **Problema:** Queda visible y sugerida desde los primeros minutos del juego, cuando sus recetas mágicas están diseñadas para juego medio con componentes arcanos.
- **Propuesta de corrección:**
  - Mover la misión de `Waystone / Warp Stone` al capítulo mágico (`arcane_expeditions.snbt`) dependiente de haber iniciado alguna de las 3 sendas arcanas (*Botania* / *Ars* / *Occultism*), **o bien** reubicarla al final de `transport.snbt` ligada a hitos de Edad de Bronce/Hierro + afinidad mágica (con texto sin mencionar `"Waystones"`).

---

## 4. Auditoría de desbloqueo de slots y Curios (Captura 8)

- **Diagnóstico técnico verificado:**
  - La mecánica de candados en el inventario principal la controla **`InventoryFree-1.20.1-3.2.1.jar`** (`defaultconfigs/inventory_free-server.toml`):
    - `availableSlots = 9` (solo hotbar desbloqueada al inicio; los 27 slots del inventario bloqueados).
    - `unlockSlotItem = "kubejs:slot_pocket"`.
    - `unlockedLostOnDeath = 0` (los slots desbloqueados no se pierden al morir) y `dropItemsInLockedSlots = false`.
  - En `kubejs/`, `kubejs:slot_pocket` se crea en `startup_scripts/custom_item.js` y tiene receta en `data/toolbelt/recipes/slot_pocket.json`.
  - **Hueco detectado en FTB Quests:** Al revisar todos los `.snbt` de `config/ftbquests/quests/chapters/`, `slot_pocket` **no aparece como recompensa ni tarea en ninguna misión** (solo como imagen decorativa en `transport.snbt:39`), y ninguna misión normal o mágica ejecuta comandos de desbloqueo (`curios add` o entrega progresiva de bolsillos).
  - **Estado en Skills (`Pufferfish's Skills`):** Únicamente `config/puffish_skills/categories/arcane_paths/definitions.json` otorga ranuras extra de Curios (`curios add ring @s 1`, `curios add bracelet @s 1`, `curios add charm @s 1`).
- **Pendiente de auditar y diseñar en el plan:**
  1. Revisar la curva de coste en `defaultconfigs/inventory_free-server.toml` (constante vs lineal/exponencial) y su balance en supervivencia.
  2. Asegurar entregas y progresión coherente de `kubejs:slot_pocket` en **misiones normales** (supervivencia, logística/transporte, almacenamiento).
  3. Coordinar ranuras `Curios` entre **misiones mágicas** (anillo, talismán, cinturón/ranura arcana) y **árbol de habilidades** (sin duplicar ni quedar huérfanas, verificando persistencia tras morir con `Curios` + sistema de muerte).

---

## 5. Guía de TFC (`Field Guide`) ausente en inventario y sin crafteo (Captura 9)

- **Diagnóstico exacto:**
  - En `config/ftbquests/quests/chapters/age-pre-industrial.snbt` (líneas `713–754`, ID `13C6B5603AB4A496`), la misión presenta como icono y primera tarea `patchouli:guide_book` con NBT `{"patchouli:book": "tfc:field_guide"}` (y como alternativa un `checkmark` porque `min_required_tasks: 1`).
  - En TFC `1.20.1`, la *Field Guide* está integrada como **pestaña del inventario** (visible arriba a la derecha en inventario normal como en Captura 11, aunque **se oculta visualmente cuando abres la vista extendida de Curios** como se aprecia en la Captura 8), por lo que el ítem físico no aparece en el inventario inicial y tampoco tiene receta de crafteo en JEI.
- **Solución propuesta:**
  1. Añadir en `KubeJS` una receta sencilla de inicio (o incluirla en el `[Akashic Tome]` inicial) para `patchouli:guide_book {"patchouli:book": "tfc:field_guide"}`.
  2. Ajustar la misión `"Everything is Here"` para explicar claramente ambos accesos (pestaña del inventario estándar + ítem/tome físico) y evitar que parezca un ítem roto sin obtención.

---

## 6. Recuperar el knapping clásico 5x5 de TFC (Captura 10)

- **Diagnóstico técnico exacto (100% viable sin romper el pack):**
  - El rechazo por el usuario a golpear piedras (`Left click a block of Hardened Stone!` con probabilidad de fallo) viene de la capa temprana de HardRock, pero **las recetas originales 5x5 de `tfc:rock_knapping` NO fueron eliminadas**:
    - Los JSON en `kubejs/data/tfc/recipes/rock_knapping/*.json` (hachas, martillos, azadas, jabalinas, cuchillos, palas) siguen intactos.
    - Las líneas `219–224` de `kubejs/server_scripts/unify_tfc.js` que las removían están **comentadas**.
    - El único bloqueo activo está en el script de 19 líneas `kubejs/server_scripts/knapping.js`, que cierra `KnappingContainer` si no llevas cuero + cincel en el inventario.
- **Advertencia crítica de dependencias:**
  - **NO eliminar el mod `tfc_stone_tools-1.20.1-forge-1.0.8.jar` directamente**, porque añade ítems usados por misiones y tags del modpack (`plant_fiber`, `plant_fiber_block`, `plant_string`, `green_plant_fabric` y la armadura vegetal en `survive.snbt` y `age-pre-industrial.snbt`).
- **Solución limpia propuesta:**
  1. Desactivar el bloqueo de `kubejs/server_scripts/knapping.js` para devolver de inmediato la cuadrícula clásica 5x5 de TFC con piedras en mano.
  2. Conservar `tfc_stone_tools` por su línea de fibras/armadura vegetal (evaluando desactivar o dejar puramente opcional/redundante el evento de golpear piedra endurecida si el mod expone config o vía KubeJS).
  3. Actualizar los tooltips engañosos de `kubejs/client_scripts/info.js` (líneas 786–794) y adaptar la misión inicial de herramientas en `age-pre-industrial.snbt`.

---

## 7. Jabalíes (`Boar`) sueltan `Pig Carcass` y sin piel al cortar (Captura 11)

- **Causa raíz doble verificada:**
  1. **Modelo/ítem incorrecto para jabalíes:** `kubejs/data/tfc/loot_tables/entities/boar.json` (heredado de HardRock) sobrescribe el botín de `tfc:boar` para que suelte `butchersdelight:deadpig` (cadáver rosado de cerdo doméstico). Además, `untamedwilds:boar` mantiene su propia loot table vanilla (`minecraft:porkchop` + materiales propios) sin unificar a TFC.
  2. **Piel ausente al cortar en el mundo:**
     - En `kubejs/data/butchersdelight/recipes/dead_pig.json`, cortar `deadpig` + cuchillo en la **cuadrícula de crafteo** sí entrega `tfc:food/pork` (14) + extras (`tfc:medium_raw_hide`, `waterflasks:bladder`, `3x tfc:blubber`, `3x minecraft:bone`).
     - Sin embargo, en `Butchersdelight beta 1.20.1 2.1.0.jar`, **el cerdo (`HookedpigBlock` / `Deadpigblock`) NO posee variante ni procedimiento `skinned` (desollado)** —a diferencia de vaca, oveja, cabra o llama—. Por tanto, colocar el cuerpo en el mundo o colgarlo y cortarlo con cuchillo da carne por piezas **pero jamás suelta piel**.
- **Soluciones viables para elegir en el plan:**
  - **Opción A (Rápida — paridad de drops):** Hacer que al cortar `deadpig` en bloque o gancho en el mundo (`LootJS` / `BlockEvents.rightClicked` / tabla de bloques) también suelte `tfc:medium_raw_hide` + `tfc:blubber` + `waterflasks:bladder`, y avisarlo en el tooltip.
  - **Opción B (Completa y visualmente coherente — recomendada):**
    - Crear un cadáver específico `kubejs:dead_boar` con textura de jabalí oscuro/peludo (basado en el recurso de jabalí/hoglin) o revisar `deadhoglin` si aplica visualmente mejor, con receta TFC y despiece en mundo garantizando `tfc:medium_raw_hide` (o piel de jabalí compatible con curtiembre TFC), carne de cerdo TFC, sebo/grasa, huesos y vejiga.
    - Unificar también `untamedwilds:boar` al mismo sistema (o deshabilitar su duplicidad con TFC si compiten en los mismos biomas).

---

## 8. Zonas de spawn: `Cataclysm`, `Ice and Fire` (`Ghost`) y auditoría global (Capturas 1, 2, 12 y 13)

### A. Hallazgo positivo + error de bioma en `Cataclysm`
- **Confirmado in-game (Captura 13):** Las estructuras de `L_Ender's Cataclysm` **ya generan correctamente** en el mundo normal (`Cursed Pyramid` visible).
- **Por qué apareció un `Koboleton` y una pirámide en llanura verde (Capturas 12–13):**
  En `kubejs/data/cataclysm/tags/worldgen/biome/has_structure/cursed_pyramid_biomes.json`, el tag incluía `"tfc:plains"` y `"tfc:lowlands"` junto a los biomas áridos. En TFC, `plains` y `lowlands` son biomas templados/verdes, no desiertos. Aunque `koboleton_spawn.json` solo listaba `badlands`/`inverted_badlands`/`canyons`, la estructura misma trae sus spawns internos y generó en `plains`/`lowlands`.
- **Otros desajustes detectados en esta misma inspección en `kubejs/data/cataclysm/tags/worldgen/biome/has_structure/`:**
  - `frosted_prison_biomes.json`: incluye `"tfc:hills"`, `"tfc:rolling_hills"`, `"tfc:plateau"` y `"tfc:volcanic_mountains"` (permite cárceles heladas en montañas volcánicas o colinas templadas).
  - `burning_arena_biomes.json`: incluye `"tfc:volcanic_mountains"` en el Overworld (revisar si la arena de Ignis debe quedar solo en el Nether o restringida a zonas volcánicas extremas).
  - *(Nota sobre temperaturas TFC)*: Como `tfc:plains`, `tfc:badlands` o `tfc:mountains` existen a cualquier latitud (desde ecuador hasta polos), además del tag de bioma conviene evaluar **clima TFC** (ej. condición/predicado de temperatura/lluvia o uso de `IaFTFC`-style climate check si aplica a estructuras).

### B. Muerte en Día 1 por `Ghost` de `Ice and Fire` (Captura 2)
- Se verificó en los JARs que la entidad `"Ghost"` que mató al jugador en la Captura 2 corresponde a **`entity.iceandfire.ghost`** (`iceandfire-2.1.13-1.20.1-beta-5.jar`).
- Estos espíritus provienen de cementerios de *Ice and Fire* que pueden aparecer cerca del área inicial y atacan con daño mágico letal para un jugador de **3 corazones** con `FirstAid`.

### C. Alcance de la auditoría global de spawns pendiente para el plan
Revisar 100% de reglas de bioma, latitud/clima, distancia al spawn y dimensión para:
1. `Cataclysm` (todas sus estructuras y mobs).
2. `Ice and Fire` (dragones, cementerios/ghosts, cíclopes, gorgonas, troles, hipogrifos, sirenas).
3. `Alex's Mobs` y `Critters & Companions` (evitar fauna tropical en polos o monstruos desbalanceados cerca del spawn).
4. `Untamed Wilds` (solapamiento con animales TFC como jabalíes).
5. `MCA Reborn` / `Villager Recruits` / `WorkersTFC` (solo Overworld vs dimensiones mágicas).
6. Generación mágica (`Botania`, `Ars Nouveau`, `Occultism`) en Overworld vs *Twilight Forest* vs *The Forgotten Lands* (`custom:deep_caves`).

---

## 9. Conflicto activo de muerte: `Corail Tombstone` vs `Corpse` (Capturas 1 y 2)

- **Hallazgo crítico extraído directamente de las Capturas 1 y 2:**
  - Aunque `config/tombstone-common.toml` tiene `no_grave_dimension = ["minecraft:overworld", "custom:deep_caves", "twilightforest:twilight_forest", "minecraft:the_nether", "minecraft:the_end"]`, al morir en el Overworld:
    1. Se creó una tumba bloqueada (`Una nueva tumba con tus objetos perdidos fue creada [bloqueada] en minecraft:overworld`).
    2. El jugador recibió `[Grave's Key]` y `Ghostly Shape` (`4:52` min en HUD).
  - Al mismo tiempo, **`corpse-forge-1.20.1-1.0.23.jar`** (+ `corpsecurioscompat` + `cosmeticcorpsecompat`) sigue instalado en `mods/`.
  - **Riesgo comprobado en `1.20.1`:** Ejecutar `Corail Tombstone` y `Corpse` en paralelo provoca conflictos de captura de muerte, posible pérdida de ítems en `Curios` o duplicación de objetos.
- **Decisión pendiente para el usuario / plan:** Elegir **uno solo** de los dos mods de muerte:
  - **Recomendado:** Mantener **`Corail Tombstone`** como sistema único (ya tiene `curio_auto_equip = true`, pack visual *Redraw* y progresión ligada a *Occultism*), ajustar `xp_loss_on_death` / `ghostly_shape_duration` / `no_grave_dimension` (limpiando Overworld si habrá tumbas), y **retirar `Corpse` + sus dos mods compat**.
  - **Alternativa:** Conservar `Corpse` y desactivar las tumbas de `Tombstone` con un addon/tweak específico o retirar `Tombstone` si no se va a usar su sistema de almas.

---

## 10. Bug del menú de logros (`BetterAdvancements`, Captura 14)

- **Diagnóstico exacto:**
  - En la Captura 14 se ve la pantalla de `BetterAdvancements-Forge-1.20.1-0.4.2.10.jar` (`1 / 2`) con pestañas arriba, en el borde izquierdo y en el borde derecho.
  - En `config/betteradvancements-client.toml` está configurado actualmente:
    - `onlyUseAboveAdvancementTabs = false`
    - `uiScaling = 70`
  - Es un fallo conocido en `BetterAdvancements 1.20.1` con packs grandes (>40 pestañas): cuando desborda hacia las columnas verticales laterales y `uiScaling` es distinto de `100` (o en escalas específicas), las cajas de colisión de las pestañas verticales intermedias se desalinean e impiden hacer clic.
- **Soluciones propuestas:**
  1. **Solución inmediata sin cambiar mods:** Poner `onlyUseAboveAdvancementTabs = true` en `config/betteradvancements-client.toml` (coloca todas las pestañas únicamente en la barra superior con paginación `1 / 2 / ...`, eliminando por completo las pestañas laterales rotas) y probar `uiScaling = 75`–`85`.
  2. **Alternativa (si persiste incomodidad):** Evaluar reemplazo por *Reliable Advancements* o *Advancement Enhancement* en `1.20.1 Forge`.

---

## 11. Quejas de la comunidad sobre HardRock TFC 4 y análisis de `IaFTFC`

### A. Quejas recurrentes y soluciones conocidas de la comunidad HTFC 4 (`1.20.1`)

| Queja / Problema de Comunidad | Origen en HTFC 4 | Cómo lo resolvemos / Mitigación propuesta |
| :--- | :--- | :--- |
| **1. Tallado inicial frustrante por RNG** | `tfc_stone_tools` + `knapping.js` (rotura 50–85% sobre piedra endurecida) | Desactivar `knapping.js` para restaurar la cuadrícula clásica 5x5 de TFC (Punto 6). |
| **2. Inventario inicial asfixiante** | `InventoryFree` (solo 9 slots) + peso TFC + mochilas caras | Recompensar `kubejs:slot_pocket` en misiones tempranas + atributos de Fuerza/Carga en Skills (Puntos 1 y 4). |
| **3. Despiece y pieles confusos** | `ButchersDelight` vs recetas TFC en mesa de crafteo (sobre todo jabalíes) | Corregir drops en mundo para jabalíes, unificar `untamedwilds:boar` y aclarar tooltips (Punto 7). |
| **4. Cuellos de botella por geología/RNG** | Búsqueda de *Kaolinite*, *Graphite*, *Borax* o piedras específicas | Mejorar explicaciones en Quests/*Field Guide*, garantizar Mapa Geológico accesible (`Ctrl+M`) y rutas alternativas equilibradas. |
| **5. Muertes "injustas" al inicio (Día 1)** | 3 corazones (`FirstAid`) + `Cold Sweat` + `Sanity` + mobs añadidos sin escalar | Auditoría de distancias mínimas (`Ice and Fire`), biomas exactos (`Cataclysm`) y escala de daño al ecosistema `1000 HP` (Fase 4 + Punto 8). |
| **6. Desync de guías/tooltips heredados** | Referencias viejas de Tinkers, teclas falsas y textos sin traducir | Limpieza continua de Quests, guías bilingües `EN`/`ES` y eliminación de nombres de mods (Punto 2). |
| **7. Caída de TPS/FPS en mid/late game** | Ticks de máquinas, físicas, partículas y generación de chunks | Ya mitigado con `ServerCore`, `ModernFix`, `FastSuite`, `Chunky`, recorte de `Physics Mod` y diseño del **Perfil Lite**. |

### B. Análisis técnico del repositorio `IaFTFC` (`c:\Users\manuel\Downloads\ModsMinecraft\IaFTFC`)

- **Dato clave de compatibilidad:** El repositorio clonado corresponde a **IaFTFC `v0.1.4` para Minecraft `1.21.1` NeoForge** (`tfc 4.2.14` + `Ice and Fire CE 2.2`, Java 21), por lo que **no se puede compilar e instalar directamente como mod en nuestro pack `1.20.1 Forge`**.
- **Valor estratégico enorme:** Su especificación (`PROJECT.md`, features **`F-001` a `F-015`**) es la hoja de ruta técnica más completa que existe para integrar *Ice and Fire* en *TerraFirmaCraft*. A continuación se detalla qué podemos portar a `1.20.1` mediante **Datapack + KubeJS** frente a lo que requeriría un addon Java propio:

| Feature `IaFTFC` | Qué hace exactamente | ¿Portar a `1.20.1 Forge` vía Datapack / KubeJS? | Notas de implementación |
| :--- | :--- | :--- | :--- |
| **`F-001` Nidos/Cuevas por clima y distancia** | Asigna biomas terrestres TFC filtrados por clima (`Ice` frío, `Fire` cálido/seco, `Lightning` templado/húmedo), separación `24/30` chunks, exclusión de `10` chunks de aldeas, distancia segura al spawn (`1000+` blqs, nosotros `3500`), ajuste de esqueletos (`1/3`) y bloqueo de spawns salvajes fuera de nidos. | **Sí (Datapack + Config)** *(parcial en clima exacto)* | Podemos controlar `structure_set`, tags de bioma TFC, `iceandfire-common.toml` y despawn/bloqueo de dragones errantes con KubeJS/InControl o tags. |
| **`F-002` Botín, cofres y minerales de cuevas TFC** | Reemplaza oro/plata/esmeralda/zafiro vanilla de nidos y pilas (`goldpile`/`silverpile`) por minerales/monedas/gemas compatibles con la geología TFC. | **Sí (`LootJS` + Datapack)** | Muy limpio con `LootJS` + reemplazo de `loot_tables` de cofres y pilas de dragón. |
| **`F-003` Aliento de dragón transforma terreno TFC** | Convierte rocas/suelos TFC en variantes quemadas/congeladas/fulguradas con física de gravedad/derrumbe TFC. | **No sin mod Java (Mixin)** | Requiere hooks internos al evento de aliento de *Ice and Fire*; opcional para versión base, prescindible o simplificable. |
| **`F-004` Alimentación de dragones con carne TFC** | Permite alimentar y domesticar dragones con carnes TFC y rechaza comida podrida. | **Sí (Tags + KubeJS)** | Añadiendo etiquetas o eventos de interacción en KubeJS para carne fresca TFC. |
| **`F-005` Plantas elementales y Stews de cría** | *Fire/Frost/Lightning Lily* adaptadas al clima/estaciones TFC como flores recogibles y recetas TFC de *Fire/Frost/Lightning Stew*. | **Sí (Datapack + KubeJS)** | Recetas 100% portables; generación de flores integrable vía biome modifiers/placed features. |
| **`F-006` Carne y platos de dragón como comida TFC** | Añade valores de nutrición y caducidad TFC (`data/tfc/tfc/food_items/`) a los 6 alimentos de dragón. | **Sí (100% Datapack JSON)** | Portable directamente en `kubejs/data/tfc/tfc/food_items/*.json`. |
| **`F-007` Incubación de huevos con calor/agua TFC** | Huevo de fuego eclosiona en fogata/forja TFC; huevo de hielo en agua dulce TFC (`tfc:fresh_water`). | **Parcial / Mixin para bloque nativo** | La lógica nativa del bloque `EntityEgg` mira fuego/agua vanilla; en KubeJS se puede facilitar fogata o bloque auxiliar sin perder compatibilidad. |
| **`F-008` Armaduras de Escamas por Knapping/Costura** | Crafteo de armadura de escamas usando mecánica TFC en lugar de mesa 3x3 vanilla. | **Sí (100% Datapack + KubeJS)** | Recetas `tfc:knapping` (tipo cuero o personalizado) para escamas de dragón. |
| **`F-009` Dragon Bone y Dragon Flute por Knapping** | Herramientas de hueso de dragón ensambladas (cabeza tallada + mango) y flauta tallada en hueso. | **Sí (100% Datapack + KubeJS)** | Encaja perfecto ahora que vamos a recuperar el knapping clásico (Punto 6). |
| **`F-010` y `F-011` Dragonsteel con calor y forja TFC** | Integra temperaturas/calor TFC, fundición en Dragon Forge con lingotes de acero TFC y forjado en yunque TFC (Tier 6–7) hacia herramientas/armaduras Dragonsteel. | **Parcial-Alto (KubeJS + Datapack)** | En `1.20.1`, los **lingotes ya existentes** de IaF pueden recibir `tfc:item_heat`, recetas de Dragon Forge usando `black_steel`/`blue_steel`/`red_steel` y recetas de yunque TFC (`tfc:anvil`) hacia piezas Dragonsteel (lo único que no existe en `1.20.1` sin mod Java son pre-piezas `sword_blade`/`pickaxe_head` con ID propio `iaftfc`, aunque podemos crear pre-formas en `kubejs` si queremos la forja pieza a pieza). |
| **`F-012` Armaduras de Dragón con metales TFC** | Crafteo/forja de armadura para montura de dragón usando chapas/aceros TFC (`wrought_iron`, `steel`, `black_steel`, etc.). | **Sí (Recetas Datapack/KubeJS)** | Mapeando acero de hierro/oro/diamante de IaF a chapas TFC o creando tiers equivalentes. |
| **`F-013` Pesos, tamaños y resistencias TFC** | Registra `tfc:item_sizes` y resistencias físicas (`crushing`/`piercing`/`slashing`) en armas/armaduras de IaF. | **Sí (100% Datapack JSON)** | Directamente compatible por JSON de TFC `1.20.1`. |
| **`F-014` Anulación de duplicados de IaF** | Deshabilita minerales, lingotes y herramientas redundantes de plata/cobre/zafiro de *Ice and Fire*. | **Sí (`KubeJS` + `LootJS`)** | Ya parcialmente cubierto y fácil de completar al 100%. |
| **`F-015` Herramientas auxiliares con materiales TFC** | Recetas TFC para *Dragon Horn*, *Staff*, *Summoning Crystal*, *Dragonseeker*, etc. | **Sí (100% Datapack + KubeJS)** | 100% portable. |

---

## 12. Matriz de viabilidad de addons agrícolas y de flora

Análisis verificado sobre `TerraFirmaCraft DEV` (`1.20.1 Forge`) y el ecosistema público `CurseForge` / `Modrinth` / `GitHub`:

| Addon Evaluado | Versión `1.20.1 Forge` | Estado Actual en Instancia | Compatibilidad `HTFC 4` y `DynamicTreesTFC` | Rendimiento (Server 16 GB / Perfil Lite) | Trabajo de Integración Necesario | Veredicto |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TFC Farming** *(BananaFructa)* | **NO** *(solo `1.12.2`)* | No instalado | N/A | N/A | **Innecesario:** TFC `1.20.1` ya trae de serie el sistema real de nutrientes N-P-K, rotación de cultivos, fertilizantes y lectura de suelo con azada. | **DESCARTE / YA EN BASE TFC** |
| **Farmer's Delight TFC** *(sir_Robson)* | **Sí** | **YA INSTALADO** (`FarmersDelightTFC-1.0.6-forge-1.20.1.jar` + `FarmersDelight 1.2.9` + `Firmalife 2.1.26` + `farmersrespite 2.1.2`) | Nativa (es del mismo autor de HTFC 4) | Excelente | Auditar que los cultivos silvestres (cebolla, tomate, col, arroz) aparezcan correctamente en worldgen y enlazarlos a misiones y Skills agronómicas. | **YA ACTIVO (AUDITAR)** |
| **TFCFertigation** | **Sí** *(CurseForge `1.20.1`)* | No instalado | **Alta:** añade capa mid/late-game sobre acueductos TFC sin reescribir la lógica base de cultivos | Muy bajo impacto (bloques tile sencillos) | Ajustar recetas a metalurgia TFC/Create, verificar líquidos con KubeJS y documentar en misiones de agricultura avanzada. | **MUY RECOMENDADO** |
| **TFC Thermal Deposits -> `TFC Volcanoes`** *(Verph)* | **Sí** *(Modrinth / CurseForge `1.20.1`)* | No instalado *(existe `hardrock-tfc-samples`, distinto)* | **Media-Alta:** requiere revisar solapamiento con azufre/sal/salitre ya existentes en TFC/IE y desactivar o limitar bombas de lava destructivas para multiplayer | Bajo-Medio (solo afecta generación de chunks nuevos + actividad volcánica configurable) | Unificar menas/polvos con `tags.js` (azufre/sal/salitre), configurar `tfc_volcanoes` sin griefing en bases y validar worldgen. | **VIABLE CON CONFIGURACIÓN** |
| **ArborFirmaCraft (`AFC`)** | **Sí** *(CurseForge `1.20.1`)* | No instalado *(pero `DynamicTrees-1.4.9`, `DynamicTreesPlus-1.2.1`, `DynamicTreesTFC-2.0.2` y `tfc_trees-1.0.0` sí están)* | **Media (Condicionada):** exige instalar además **`Dynamic Trees Addon Lib`** y **`Dynamic Trees AFC`** para no romper los árboles dinámicos | **Medio-Alto en RAM/carga:** suma decenas de bloques, árboles dinámicos, hojas estacionales y texturas (afecta a **Perfil Lite**) | Alto: mapear nuevas maderas en `tags.js`, `unify_tfc.js`, recetas de Create/IE/botes/barricas, `WorkersTFC`, *tapping* de savia/látex y pruebas de memoria en PCs Lite. | **OPCIONAL AVANZADO (TRAS ESTABILIZAR)** |
| **TFC Florae** | **NO oficial** *(solo `1.12.2` y `1.18.2`; solo forks experimentales WIP en GitHub)* | No instalado | **Conflicto alto:** altera masivamente generación de suelos/biomas/plantas y choca con `DynamicTreesTFC` y la geología de HTFC 4 | **Alto impacto** en tiempos de carga, RAM del cliente Lite y TPS de worldgen | Muy alto e inestable en un modpack de 380+ mods | **DESCARTADO** |

---

## Decisiones Concretas Pendientes Antes del Plan Maestro

1. **Sistema de Muerte único (Punto 9):** ¿Confirmas quedarnos **solo con `Corail Tombstone`** (activando tumbas en Overworld/dimensiones y retirando `Corpse`) o prefieres el camino inverso?
2. **Cadáver de Jabalí (Punto 7):** ¿Prefieres la **Opción A** (inyectar piel en mundo sobre el cuerpo actual + tooltip claro) o la **Opción B** (ítem/cadáver visual propio de jabalí + unificación de `untamedwilds:boar`)?
3. **Ubicación de Waystones (Punto 3):** ¿Mover la misión de *Waystone / Warp Stone* al capítulo mágico (`arcane_expeditions.snbt`) tras iniciar una senda mágica, o dejarla al final de `transport.snbt` ligada a juego medio?
4. **Addons Agrícolas / Mundo (Punto 12):** ¿Añadimos **`TFCFertigation`** (y opcionalmente **`TFC Volcanoes`** sin destrucción de bases)? ¿Dejamos **`ArborFirmaCraft + Dynamic Trees AFC`** como expansión opcional o para una prueba dedicada vigilando la RAM de PCs Lite?
5. **Primeros Auxilios por extremidad (Punto 1):** Confirmar si te convence la implementación completa vía **`KubeJS`** (curación escalada, menos penalizaciones, conservación de vendas, transferencia entre extremidades y bonus tras curarse) o si más adelante evaluamos un micro-mod Forge exclusivo para modificar el tiempo visual por jugador y extremidad.
