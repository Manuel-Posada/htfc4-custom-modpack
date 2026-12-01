# Diseño Maestro del Modpack (Plan Cerrado)

> **Estado:** Arquitectura y balance cerrados tras sesión `/grill-me` (2026-11-28)  
> **Versión:** Minecraft `1.20.1` (Forge `47.4.13`) | **Base:** HardRock TerraFirmaCraft 4  
> **Servidor Objetivo:** Linux local (`i7 12.ª gen`, `16 GB RAM`, pico de `6 jugadores`) + **Perfil Lite** para clientes modestos.

---

## 1. Identidad y Progresión por Eras (5 Eras + 2 Caminos de Endgame)

| Era | Enfoque Principal | Mods y Hitos Clave |
| :--- | :--- | :--- |
| **Era 1: Supervivencia Primitiva** | Geología, clima (`Cold Sweat`), salud por extremidades (`FirstAid`), cordura (`Sanity`), caminos naturales (`TRMT`), hordas (`The Hordes`) | Base HardRock TFC 4, `FirmaLife`, `Butcher's Delight`, `ImmersiveMC` (opcional), fauna coexistente (`TFC` + `Alex's Mobs` + `Critters`). Overworld **100% realista** sin flores brillantes ni dragones cerca del spawn. |
| **Era 2: Metales y Navegación Marítima** | Cobre, bronce, hierro forjado, latón, primeras expediciones oceánicas y transporte real | `Eureka! Ships` (Floater, Ballast, Anchor, Ship Helm en KubeJS), `Create` temprano, `alekiNiftyShips` / `FirmaCiv` como transición previa. |
| **Era 3: Ingeniería Industrial y Aeronaves** | Acero, automatización mecánica/eléctrica, barcos armados y dirigibles | `Eureka! Ships` (Engine y Balloons con acero + Create + IE), `Create 6.0.6` + `Create Big Cannons`, `Immersive Engineering` + `Immersive Geology`, `CC: Tweaked` + `Advanced Peripherals` (computadoras de a bordo). |
| **Era 4: Lo Oculto y lo Mítico (Camino Arcano)** | Descubrimiento tardío y escalonado de magia oculta, cuevas abisales y bestias legendarias | **Botania (+MythicBotany/Botanical Machinery)** (flores en *Twilight Forest* o alquimia TFC) -> **Ars Nouveau (+5 addons)** (flora ultra-rara, sinergia Create/Source) -> **Occultism** (Acero Negro, rituales oscuros, sinergia `Sanity`), **Alex's Caves** (filtrado sin menas vanilla), **Ice and Fire** (`3500+` bloques), **L_Ender's Cataclysm**, **Relics (+RAM/RAC)**. |
| **Era 5: Alta Tecnología y Espacio (Camino Tecnológico Opcional)** | Energía nuclear/avanzada, almacenamiento digital y exploración espacial | `Mekanism`, `PneumaticCraft`, `Refined Storage`, `Ad Astra` (conservando la cadena de misiones de HardRock como rama paralela de endgame). |

---

## 2. Decisiones Arquitectónicas Cerradas

### A. Poda Selectiva de Transporte / Seguridad Redundante
- **Se eliminan de HTFC 4:** `Ultimate Car Mod` (`car-forge`), `Immersive Aircraft` y `SecurityCraft` (limpiando sus referencias en `kubejs/server_scripts/`).
- **Motivo:** Garantizar que **Valkyrien Skies 2 + Eureka! Ships + Create + IE** sean los protagonistas absolutos del transporte y la logística móvil, ahorrando RAM y tiempo de carga.
- **Se conservan:** `Mekanism`, `PneumaticCraft`, `Refined Storage` y `Ad Astra` como Era 5 opcional (sin romper FTB Quests de HardRock).

### B. Combate, `FirstAid` (4 HP Cabeza / 6 HP Torso) y Tiers de Equipo
- **Escala real de HTFC 4:** `FirstAid` opera en escala vanilla por extremidades (`4 HP` cabeza, `6 HP` torso). No se multiplica el daño x50.
- **Progresión estricta por Tiers:**
  - El equipo de TFC (cobre -> bronce -> hierro forjado -> acero -> acero negro -> acero azul/rojo) es la columna vertebral de las Eras 1–3.
  - Las armas y armaduras de **`Ice and Fire`**, **`Cataclysm`**, **`Alex's Caves`** y **`Botania`** se rebalancean como **Tier Endgame** (superando ligeramente al Acero Azul/Rojo, pero exigiendo esos metales y/o drops de jefes para forjarse).
- **Dragones y Jefes justos en Multijugador:**
  - `Ice and Fire`: `Dangerous World Gen Dist From Spawn = 3500+`, `Dragon Griefing = 1` (solo bloques débiles, protegiendo cascos de barcos de Valkyrien Skies y bases de piedra/metal).
  - Daño de jefes (`Ice and Fire`, `Cataclysm`, `Alex's Caves`) calibrado para exigir preparación real (armadura de acero avanzado, magia defensiva o barco artillado), evitando one-shots injustos en la cabeza por `FirstAid`.

### C. Magia Verdaderamente Oculta y Conectada
1. **Overworld limpio al inicio:** Desactivar generación superficial masiva de flores de **Botania** en el Overworld; se descubren en **Twilight Forest** o sintetizando **Fertilizante Floral** con alquimia TFC. En `tfc_ars_compat`, subir rareza de *Sourceberries* y *Archwood* (`rarity_chance = 90–120`).
2. **Escalonamiento:** **Botania** (Hierro/Acero + Botánica) -> **Ars Nouveau** (Acero/Latón + Imbuement + Create/Source) -> **Occultism** (Acero Negro + cuevas/rituales oscuros).
3. **Sinergias cruzadas:** Conectar *Mana* (Botania) + *Source* (Ars/Starbunclemania/Ars Creo) + *Espíritus* (Occultism) + *Create* + *Sanity*.

### D. `Alex's Caves` Filtrado y Tardío
- Anular/reemplazar menas vanilla (hierro, carbón, oro, diamante, cobre, redstone, lapislázuli) dentro de `Alex's Caves` para que **jamás permitan saltarse la metalurgia de TFC**.
- Conservar intactos sus materiales únicos y épicos (*Galena*, *Neodimio*, *Uranio*, *Ámbar*, *Perlas*, etc.) y aumentar su rareza en `config/alexscaves_biome_generation/`.

### E. Progresión de Personaje (`Pufferfish's Skills + Attributes` + `Relics` + `Curios`)
Cuatro ejes progresivos sin bloat de mods RPG adicionales:
1. **Combate y Puntería:** Sube XP al usar espada, arco o mosquete -> velocidad de tensado/proyectiles, daño leve, resistencia/menor desgaste.
2. **Oficios y Supervivencia:** Sube XP al minar, talar y explorar -> velocidad de minado, estamina, fortuna leve.
3. **Sendas Arcanas (Bloqueado al inicio):** Solo se desbloquea y gana XP avanzando en **Botania / Ars Nouveau / Occultism** -> poder mágico, regeneración y afinidades (justifica el progreso mágico a nivel de personaje).
4. **Slots extra de `Curios` (Anillos/Brazaletes para `Relics`):** Desbloqueables únicamente en nodos tardíos de Sendas Arcanas o derrotando jefes/rituales difíciles.

### F. Optimización Equilibrada y "Perfil Lite"
- **Limpieza:** Retirar `Chunk-Pregenerator` (duplicado) y dejar solo **`Chunky`** para pre-generación en Linux.
- **Nuevos mods de rendimiento:** Añadir **`ServerCore`** (control dinámico de chunks/entidades para 6 jugadores en barcos), **`Spark`** (profiler TPS/RAM) y **`AllTheLeaks`**.
- **Clima (`Weather2`):** Conservar tormentas atmosféricas y desactivar tornados destructores de bloques para proteger TPS y naves VS2.
- **Perfil Ultra-Ligero ("Lite"):** Paquete de configs preajustado para compañeros con PCs modestos (sin `Physics Mod`, sin `sodiumdynamiclights`, partículas mínimas de `Weather2`, `Embeddium` al máximo rendimiento y sin shaders).

---

## 3. Regla Obligatoria de Obtenibilidad
Todo mod añadido debe pasar la auditoría de 4 puntos:
1. Generación de recursos compatible con TFC (o ruta alternativa vía KubeJS/Twilight Forest).
2. Cero recetas rotas que pidan ítems vanilla inobtenibles en TFC.
3. Progresión asignada a una Era clara.
4. Verificación visible en JEI.
