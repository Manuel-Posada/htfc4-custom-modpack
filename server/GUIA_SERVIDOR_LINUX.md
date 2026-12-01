# Guía Rápida de Despliegue — Servidor Dedicado Linux (1.20.1 Forge `47.4.13`)

## 1. Requisitos en el portátil Linux (i7 12.ª gen / 16 GB RAM)
Instalar **Java 17** (Temurin / OpenJDK 17):
```bash
sudo apt update && sudo apt install -y openjdk-17-jre-headless screen
java -version
```

## 2. Instalar Forge Server `1.20.1-47.4.13`
1. Descargar el instalador de Forge `1.20.1-47.4.13` y ejecutar en la carpeta del servidor:
   ```bash
   java -jar forge-1.20.1-47.4.13-installer.jar --installServer
   ```
2. Copiar desde tu instancia probada **`TerraFirmaCraft DEV`** hacia la carpeta del servidor Linux:
   - `mods/`
   - `config/`
   - `defaultconfigs/`
   - `kubejs/`
   - `scripts/`
3. Copiar `start_server.sh` (hacer `chmod +x start_server.sh`) y aplicar los ajustes de `server.properties.recommended` (especialmente **`allow-flight=true`** para *Valkyrien Skies 2*).

## 3. Quitar mods exclusivos de Cliente en la carpeta `mods/` del Servidor
Antes de arrancar el servidor en Linux, elimina de `server/mods/` los mods puramente gráficos de cliente para evitar crasheos y ahorrar RAM:
- `embeddium-*.jar`, `oculus-*.jar`, `ImmediatelyFast-*.jar`, `entityculling-*.jar`
- `sodiumdynamiclights-*.jar`, `sodiumoptionsapi-*.jar`, `gpumemleakfix-*.jar`
- `physics-mod-*.jar`, `sound-physics-remastered-*.jar`, `AmbientSounds_*.jar`, `PresenceFootsteps-*.jar`, `ExtremeSoundMuffler-*.jar`
- `fancymenu_*.jar`, `drippyloadingscreen_*.jar`, `konkrete_*.jar`, `melody_*.jar` *(si están presentes)*

## 4. Pre-generación obligatoria con `Chunky` (elimina el 90% de tirones en juego y en *The Forgotten Lands*)
Arranca el servidor dentro de `screen -S mc ./start_server.sh` y, antes de invitar a los 6 jugadores, ejecuta en la consola del servidor la pre-generación tanto del **Overworld** como de **The Forgotten Lands (`custom:deep_caves`)**:

```text
# 1. Pre-generar el Overworld de TerraFirmaCraft (6000x6000 bloques)
chunky world minecraft:overworld
chunky center 0 0
chunky radius 3000
chunky start

# 2. Cuando termine el Overworld, pre-generar The Forgotten Lands (3000x3000 bloques)
chunky world custom:deep_caves
chunky center 0 0
chunky radius 1500
chunky start
```
*(Pre-generar `custom:deep_caves` elimina por completo la demora inicial al cruzar el portal de la reliquia por primera vez.)*

## 5. Diagnóstico de TPS en vivo con `Spark`
Si algún día notas lag con 6 personas y varios barcos activos, ejecuta:
```text
spark tps
spark profiler start --timeout 60
```
Esto generará un enlace web exacto mostrando qué entidad o mod consume CPU.

## 6. Conexión de los 6 jugadores
- **Red local (LAN):** Conectar a la IP local del portátil Linux (ej. `192.168.1.X:25565`).
- **Jugadores externos (sin abrir puertos del router):** Instalar **Tailscale** o **ZeroTier** en el servidor Linux y en las PCs de los jugadores (latencia bajísima, cifrado y cero configuración de NAT/port-forwarding).
