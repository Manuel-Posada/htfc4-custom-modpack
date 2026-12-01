# Cliente Perfil Lite — HardRock TFC 4 Custom PVP

- **Minecraft / Forge:** `1.20.1` / `1.20.1-47.4.13`
- **Mods incluidos:** `371` (**100% compatible** con el mismo servidor Linux y con jugadores en Perfil Estandar)
- **RAM recomendada en launcher:** `6144 MB` a `8192 MB` (`6-8 GB`)

## Diferencias frente al Perfil Estandar
Se conservaron `Embeddium`, `EntityCulling`, `ImmediatelyFast`, `ModernFix`, `FerriteCore`, `FpsReducer2` y los 5 resourcepacks (incluyendo traduccion de guias al espanol y JEI en ingles), y se excluyeron unicamente los **7 mods pesados puramente visuales/audio del cliente**:
- `AmbientSounds_FORGE_v6.3.3_mc1.20.1.jar`
- `ItemPhysic_FORGE_v1.8.9_mc1.20.1.jar`
- `oculus-mc1.20.1-1.8.0.jar`
- `physics-mod-3.0.14-mc-1.20.1-forge.jar`
- `PresenceFootsteps-1.20.1-1.9.1-beta.1.jar`
- `sodiumdynamiclights-forge-1.0.10-1.20.1.jar`
- `sound-physics-remastered-forge-1.20.1-1.5.1.jar`

Ademas `options.txt` viene preajustado para mejor rendimiento (`renderDistance:6`, `simulationDistance:5`, `particles:2`, `renderClouds:"false"`, `entityShadows:false`, `graphicsMode:0`, `mipmapLevels:2`, `biomeBlendRadius:1`), manteniendo **`K` = Arboles de Habilidades** y los resourcepacks activos.

## Instalacion
1. Crea una instancia de **Minecraft 1.20.1** con **Forge 47.4.13**.
2. Copia todo el contenido de esta carpeta (`mods/`, `config/`, `defaultconfigs/`, `kubejs/`, `resourcepacks/`, `options.txt`) en tu instancia.
3. Asigna entre `6 GB` y `8 GB` de RAM en Java 17.
