# Servidor Linux Dedicado — HardRock TFC 4 Custom PVP

- **Minecraft / Forge:** `1.20.1` / `1.20.1-47.4.13`
- **Mods incluidos:** `350` (se excluyeron los 28 mods puramente cliente)
- **Hardware objetivo:** Linux (`i7 12th Gen`, `16 GB RAM`, hasta `6 jugadores` PVP)

## 1. Preparar Java 17 en Ubuntu / Debian
```bash
sudo apt update
sudo apt install -y openjdk-17-jre-headless curl tmux
java -version
```

## 2. Permisos y primer arranque
Copia toda esta carpeta al servidor Linux y ejecuta:
```bash
chmod +x start_server.sh
./start_server.sh
```
En el primer arranque, `start_server.sh` descarga e instala automaticamente Forge `1.20.1-47.4.13` y luego inicia el servidor con los flags Aikar (`-Xms8G -Xmx10G`).

## 3. Puertos y red
- **Minecraft TCP:** `25565/tcp`
- **Simple Voice Chat UDP:** `24454/udp` (abrir en firewall/router o usar Tailscale / ZeroTier para juego privado)

```bash
sudo ufw allow 25565/tcp
sudo ufw allow 24454/udp
```

## 4. Pre-generacion recomendada con Chunky (sin jugadores)
Antes de invitar jugadores, ejecuta dentro de `tmux` los comandos de `pregen_chunky.txt` para pre-generar `minecraft:overworld` (radio `3800`, cubriendo las 6 cuevas de Alex's Caves y el umbral de Ice and Fire).

## 5. Sesion persistente y backups
```bash
tmux new -s htfc4
./start_server.sh
# Para salir sin cerrar el servidor: Ctrl+B y luego D
# Para volver a entrar: tmux attach -t htfc4
```
Realiza respaldo diario de `world/` (con `stop` previo o backup programado en cron) para proteger construcciones y progreso de equipos PVP.
