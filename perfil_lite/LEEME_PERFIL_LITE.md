# Perfil Ultra-Ligero ("Lite") para PCs Modestos

Este perfil es **100% compatible con el servidor multijugador** (no cambia ni un solo bloque, receta o entidad del servidor), pero elimina efectos visuales pesados en el cliente para que los jugadores con equipos modestos jueguen fluidos sin tener que configurar nada manualmente.

## Cómo aplicarlo en el perfil del jugador (2 pasos)

1. **Desactivar/borrar 3 mods puramente visuales del lado cliente** dentro de `mods/`:
   - `physics-mod-3.0.14-mc-1.20.1-forge.jar` *(elimina físicas/ragdolls en cliente)*
   - `sodiumdynamiclights-forge-1.0.10-1.20.1.jar` *(elimina luces dinámicas portátiles)*
   - `oculus-mc1.20.1-1.8.0.jar` *(elimina el motor de shaders)*
   - *(Opcional si sigue con pocos FPS: `sound-physics-remastered-forge-1.20.1-1.5.1.jar` y `AmbientSounds_FORGE_v6.3.3_mc1.20.1.jar`.)*

2. **Copiar la carpeta `config/` de este `perfil_lite`** encima de la carpeta `config/` de la instancia del jugador (reemplazando archivos):
   - `embeddium-options.json` (máximo rendimiento, hojas/clima `FAST`, culling optimizado para barcos de Valkyrien Skies).
   - `Weather2/Particle.toml` (partículas de tormenta/lluvia/viento al mínimo).

3. **RAM recomendada para el cliente Lite:** Asignar **6 GB (`6144 MB`)** en CurseForge/Prism Launcher y dejar distancia de renderizado en **`8 chunks`** (con distancia de simulación en `6`).
