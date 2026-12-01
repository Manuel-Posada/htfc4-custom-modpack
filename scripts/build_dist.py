#!/usr/bin/env python3
"""Construye los paquetes de distribucion para Servidor Linux, Cliente Estandar y Cliente Lite."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

INSTANCE_DIR = Path(r"C:\Users\manuel\curseforge\minecraft\Instances\TerraFirmaCraft DEV")
DIST_DIR = Path(r"c:\Users\manuel\Downloads\ModsMinecraft\distribucion")

FORGE_VERSION = "1.20.1-47.4.13"
FORGE_INSTALLER_URL = (
    f"https://maven.minecraftforge.net/net/minecraftforge/forge/{FORGE_VERSION}/"
    f"forge-{FORGE_VERSION}-installer.jar"
)

# 28 jars puramente cliente verificados contra mods/ (NO incluir mods compartidos servidor/cliente)
SERVER_EXCLUDE_CLIENT_JARS: tuple[str, ...] = (
    "AmbientSounds_FORGE_v6.3.3_mc1.20.1.jar",
    "BetterAdvancements-Forge-1.20.1-0.4.2.10.jar",
    "BetterF3-7.0.2-Forge-1.20.1.jar",
    "chloride-FORGE-mc1.20.1-v1.7.5.jar",
    "configured-forge-1.20.1-2.2.3.jar",
    "Controlling-forge-1.20.1-12.0.2.jar",
    "darkness-forge-1.20.1-2.0.103-fork.jar",
    "defaultoptions-forge-1.20.1-18.0.4.jar",
    "drippyloadingscreen_forge_3.1.0_MC_1.20.1.jar",
    "embeddium-0.3.31+mc1.20.1.jar",
    "entityculling-forge-1.9.5-mc1.20.1.jar",
    "experimentalsettingsdisabler-1.20.1-3.0.jar",
    "ExtremeSoundMuffler-3.50-forge-1.20.1.jar",
    "fancymenu_forge_3.8.1_MC_1.20.1.jar",
    "FpsReducer2-forge-1.20.1-2.5.1.jar",
    "ImmediatelyFast-Forge-1.5.3+1.20.4.jar",
    "ItemPhysic_FORGE_v1.8.9_mc1.20.1.jar",
    "melody_forge_1.0.3_MC_1.20.1-1.20.4.jar",
    "MouseTweaks-forge-mc1.20.1-2.25.1.jar",
    "oculus-mc1.20.1-1.8.0.jar",
    "physics-mod-3.0.14-mc-1.20.1-forge.jar",
    "PresenceFootsteps-1.20.1-1.9.1-beta.1.jar",
    "Reblured-1.20.1-1.3.0.jar",
    "seamless-loading-screen-2.0.3+1.20.1-forge.jar",
    "sodiumdynamiclights-forge-1.0.10-1.20.1.jar",
    "sodiumoptionsapi-forge-1.0.10-1.20.1.jar",
    "sound-physics-remastered-forge-1.20.1-1.5.1.jar",
    "TFCVesselTooltip-1.20.1-1.1.jar",
)

# 7 jars pesados visuales/audio excluidos solo en Perfil Lite
LITE_EXCLUDE_HEAVY_JARS: tuple[str, ...] = (
    "AmbientSounds_FORGE_v6.3.3_mc1.20.1.jar",
    "ItemPhysic_FORGE_v1.8.9_mc1.20.1.jar",
    "oculus-mc1.20.1-1.8.0.jar",
    "physics-mod-3.0.14-mc-1.20.1-forge.jar",
    "PresenceFootsteps-1.20.1-1.9.1-beta.1.jar",
    "sodiumdynamiclights-forge-1.0.10-1.20.1.jar",
    "sound-physics-remastered-forge-1.20.1-1.5.1.jar",
)

LITE_OPTIONS_OVERRIDES: dict[str, str] = {
    "renderDistance": "6",
    "simulationDistance": "5",
    "particles": "2",
    "renderClouds": '"false"',
    "entityShadows": "false",
    "graphicsMode": "0",
    "mipmapLevels": "2",
    "biomeBlendRadius": "1",
}


def write_lf(path: Path, content: str) -> None:
    """Escribe un archivo UTF-8 sin BOM garantizando saltos de linea LF."""
    normalized = content.replace("\r\n", "\n").replace("\r", "\n")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(normalized.encode("utf-8"))


def copy_mods(src_mods: Path, dst_mods: Path, exclude: set[str]) -> list[str]:
    """Copia todos los .jar de mods/ excepto los excluidos y retorna sus nombres ordenados."""
    dst_mods.mkdir(parents=True, exist_ok=True)
    copied: list[str] = []
    for jar in sorted(src_mods.iterdir(), key=lambda p: p.name.lower()):
        if not jar.is_file() or jar.suffix.lower() != ".jar":
            continue
        if jar.name in exclude:
            continue
        shutil.copy2(jar, dst_mods / jar.name)
        copied.append(jar.name)
    return copied


def copy_shared_dirs(target_dir: Path, include_resourcepacks: bool) -> None:
    """Copia config/, defaultconfigs/, kubejs/ y opcionalmente resourcepacks/ y defaultoptions/."""
    dirs = ["config", "defaultconfigs", "kubejs"]
    if include_resourcepacks:
        dirs.append("resourcepacks")
    for rel in dirs:
        src = INSTANCE_DIR / rel
        if src.exists():
            shutil.copytree(src, target_dir / rel, dirs_exist_ok=True)
    if include_resourcepacks:
        defaultopts = INSTANCE_DIR / "defaultoptions"
        if defaultopts.exists():
            shutil.copytree(defaultopts, target_dir / "defaultoptions", dirs_exist_ok=True)


def write_manifest(path: Path, jars: list[str], title: str) -> None:
    """Escribe manifest_mods.txt con la lista ordenada de jars."""
    lines = [f"# {title} ({len(jars)} mods)", *jars, ""]
    write_lf(path, "\n".join(lines))


def tune_lite_options(src_options: Path, dst_options: Path) -> None:
    """Copia options.txt aplicando ajustes ligeros y preservando keybinds y resourcePacks."""
    raw_lines = src_options.read_text(encoding="utf-8").splitlines()
    seen: set[str] = set()
    out_lines: list[str] = []
    for line in raw_lines:
        if ":" in line:
            key, _ = line.split(":", 1)
            if key in LITE_OPTIONS_OVERRIDES:
                out_lines.append(f"{key}:{LITE_OPTIONS_OVERRIDES[key]}")
                seen.add(key)
                continue
        out_lines.append(line)
    for key, val in LITE_OPTIONS_OVERRIDES.items():
        if key not in seen:
            out_lines.append(f"{key}:{val}")
    write_lf(dst_options, "\n".join(out_lines) + "\n")


def tune_lite_embeddium(json_path: Path) -> None:
    """Ajusta claves ligeras existentes en embeddium-options.json si es JSON valido."""
    if not json_path.exists():
        return
    try:
        data = json.loads(json_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return
    quality = data.get("quality")
    if isinstance(quality, dict):
        if "weather_quality" in quality:
            quality["weather_quality"] = "FAST"
        if "leaves_quality" in quality:
            quality["leaves_quality"] = "FAST"
        if "cloud_quality" in quality:
            quality["cloud_quality"] = "FAST"
        if "enable_vignette" in quality:
            quality["enable_vignette"] = False
    write_lf(json_path, json.dumps(data, indent=2, ensure_ascii=False) + "\n")


def build_server_linux(src_mods: Path) -> list[str]:
    """Genera distribucion/servidor_linux/."""
    out = DIST_DIR / "servidor_linux"
    out.mkdir(parents=True, exist_ok=True)

    jars = copy_mods(src_mods, out / "mods", set(SERVER_EXCLUDE_CLIENT_JARS))
    copy_shared_dirs(out, include_resourcepacks=False)
    write_manifest(out / "manifest_mods.txt", jars, "Servidor Linux HTFC4 Custom")

    write_lf(
        out / "eula.txt",
        "# Al mantener eula=true aceptas el Minecraft EULA (https://aka.ms/MinecraftEULA).\n"
        "eula=true\n",
    )

    write_lf(
        out / "server.properties",
        "\n".join(
            [
                "# Configuracion recomendada para Servidor Linux Dedicado (6 jugadores PVP)",
                "accepts-transfers=false",
                "allow-flight=true",
                "allow-nether=true",
                "broadcast-console-to-ops=true",
                "broadcast-rcon-to-ops=true",
                "difficulty=normal",
                "enable-command-block=true",
                "enable-jmx-monitoring=false",
                "enable-query=false",
                "enable-rcon=false",
                "enable-status=true",
                "enforce-secure-profile=false",
                "enforce-whitelist=false",
                "entity-broadcast-range-percentage=100",
                "force-gamemode=false",
                "function-permission-level=2",
                "gamemode=survival",
                "generate-structures=true",
                "generator-settings={}",
                "hardcore=false",
                "hide-online-players=false",
                "level-name=world",
                "level-seed=",
                "level-type=tfc\\:overworld",
                "max-chained-neighbor-updates=1000000",
                "max-players=8",
                "max-tick-time=120000",
                "max-world-size=29999984",
                "motd=HardRock TFC 4 Custom PVP (1.20.1)",
                "network-compression-threshold=256",
                "online-mode=true",
                "op-permission-level=4",
                "player-idle-timeout=0",
                "prevent-proxy-connections=false",
                "pvp=true",
                "query.port=25565",
                "rate-limit=0",
                "rcon.password=",
                "rcon.port=25575",
                "require-resource-pack=false",
                "resource-pack=",
                "resource-pack-prompt=",
                "resource-pack-sha1=",
                "server-ip=",
                "server-port=25565",
                "simulation-distance=6",
                "spawn-animals=true",
                "spawn-monsters=true",
                "spawn-npcs=true",
                "spawn-protection=0",
                "sync-chunk-writes=false",
                "use-native-transport=true",
                "view-distance=8",
                "white-list=false",
                "",
            ]
        ),
    )

    write_lf(
        out / "user_jvm_args.txt",
        "\n".join(
            [
                "# Flags Aikar G1GC para Java 17 (Servidor Linux 16 GB RAM -> 8-10 GB JVM)",
                "-Xms8G",
                "-Xmx10G",
                "-XX:+UseG1GC",
                "-XX:+ParallelRefProcEnabled",
                "-XX:MaxGCPauseMillis=200",
                "-XX:+UnlockExperimentalVMOptions",
                "-XX:+DisableExplicitGC",
                "-XX:+AlwaysPreTouch",
                "-XX:G1NewSizePercent=30",
                "-XX:G1MaxNewSizePercent=40",
                "-XX:G1HeapRegionSize=8M",
                "-XX:G1ReservePercent=20",
                "-XX:G1HeapWastePercent=5",
                "-XX:G1MixedGCCountTarget=4",
                "-XX:InitiatingHeapOccupancyPercent=15",
                "-XX:G1MixedGCLiveThresholdPercent=90",
                "-XX:G1RSetUpdatingPauseTimePercent=5",
                "-XX:SurvivorRatio=32",
                "-XX:+PerfDisableSharedMem",
                "-XX:MaxTenuringThreshold=1",
                "",
            ]
        ),
    )

    write_lf(
        out / "start_server.sh",
        "\n".join(
            [
                "#!/usr/bin/env bash",
                "set -euo pipefail",
                "",
                f'FORGE_VERSION="{FORGE_VERSION}"',
                f'INSTALLER_JAR="forge-${{FORGE_VERSION}}-installer.jar"',
                f'INSTALLER_URL="{FORGE_INSTALLER_URL}"',
                'UNIX_ARGS="libraries/net/minecraftforge/forge/${FORGE_VERSION}/unix_args.txt"',
                "",
                'if ! command -v java >/dev/null 2>&1; then',
                '  echo "ERROR: Java 17 no esta instalado. Instala openjdk-17-jre-headless."' ,
                "  exit 1",
                "fi",
                "",
                'JAVA_MAJOR=$(java -version 2>&1 | awk -F\'"\' \'/version/ {print $2}\' | cut -d. -f1)',
                'if [[ "${JAVA_MAJOR}" != "17" ]]; then',
                '  echo "ADVERTENCIA: Se recomienda Java 17 para Forge 1.20.1 (detectado: Java ${JAVA_MAJOR})."',
                "fi",
                "",
                'if [[ ! -f "${UNIX_ARGS}" ]]; then',
                '  echo "Instalando servidor Forge ${FORGE_VERSION}..."',
                '  if [[ ! -f "${INSTALLER_JAR}" ]]; then',
                '    if command -v curl >/dev/null 2>&1; then',
                '      curl -fsSL -o "${INSTALLER_JAR}" "${INSTALLER_URL}"',
                '    elif command -v wget >/dev/null 2>&1; then',
                '      wget -q -O "${INSTALLER_JAR}" "${INSTALLER_URL}"',
                "    else",
                '      echo "ERROR: Se requiere curl o wget para descargar ${INSTALLER_JAR}."',
                "      exit 1",
                "    fi",
                "  fi",
                '  java -jar "${INSTALLER_JAR}" --installServer',
                "fi",
                "",
                'exec java @user_jvm_args.txt @"${UNIX_ARGS}" nogui "$@"',
                "",
            ]
        ),
    )

    write_lf(
        out / "pregen_chunky.txt",
        "\n".join(
            [
                "# Comandos para pre-generar chunks en consola del servidor ANTES de abrir a jugadores",
                "",
                "# 1. Overworld (radio 3800 bloques = cubre cuevas Alex's Caves + umbral 3500 de Ice and Fire):",
                "chunky world minecraft:overworld",
                "chunky center 0 0",
                "chunky radius 3800",
                "chunky start",
                "",
                "# Comandos de control durante la pre-generacion:",
                "chunky progress",
                "chunky pause",
                "chunky continue",
                "",
                "# 2. Diagnostico de rendimiento en vivo (Spark y ServerCore):",
                "spark tps",
                "spark profiler start --timeout 60",
                "servercore status",
                "",
            ]
        ),
    )

    write_lf(
        out / "LEEME_SERVIDOR_LINUX.md",
        "\n".join(
            [
                "# Servidor Linux Dedicado — HardRock TFC 4 Custom PVP",
                "",
                f"- **Minecraft / Forge:** `1.20.1` / `{FORGE_VERSION}`",
                f"- **Mods incluidos:** `{len(jars)}` (se excluyeron los {len(SERVER_EXCLUDE_CLIENT_JARS)} mods puramente cliente)",
                "- **Hardware objetivo:** Linux (`i7 12th Gen`, `16 GB RAM`, hasta `6 jugadores` PVP)",
                "",
                "## 1. Preparar Java 17 en Ubuntu / Debian",
                "```bash",
                "sudo apt update",
                "sudo apt install -y openjdk-17-jre-headless curl tmux",
                "java -version",
                "```",
                "",
                "## 2. Permisos y primer arranque",
                "Copia toda esta carpeta al servidor Linux y ejecuta:",
                "```bash",
                "chmod +x start_server.sh",
                "./start_server.sh",
                "```",
                "En el primer arranque, `start_server.sh` descarga e instala automaticamente Forge `1.20.1-47.4.13` y luego inicia el servidor con los flags Aikar (`-Xms8G -Xmx10G`).",
                "",
                "## 3. Puertos y red",
                "- **Minecraft TCP:** `25565/tcp`",
                "- **Simple Voice Chat UDP:** `24454/udp` (abrir en firewall/router o usar Tailscale / ZeroTier para juego privado)",
                "",
                "```bash",
                "sudo ufw allow 25565/tcp",
                "sudo ufw allow 24454/udp",
                "```",
                "",
                "## 4. Pre-generacion recomendada con Chunky (sin jugadores)",
                "Antes de invitar jugadores, ejecuta dentro de `tmux` los comandos de `pregen_chunky.txt` para pre-generar `minecraft:overworld` (radio `3800`, cubriendo las 6 cuevas de Alex's Caves y el umbral de Ice and Fire).",
                "",
                "## 5. Sesion persistente y backups",
                "```bash",
                "tmux new -s htfc4",
                "./start_server.sh",
                "# Para salir sin cerrar el servidor: Ctrl+B y luego D",
                "# Para volver a entrar: tmux attach -t htfc4",
                "```",
                "Realiza respaldo diario de `world/` (con `stop` previo o backup programado en cron) para proteger construcciones y progreso de equipos PVP.",
                "",
            ]
        ),
    )
    return jars


def build_client_standard(src_mods: Path) -> list[str]:
    """Genera distribucion/cliente_estandar/."""
    out = DIST_DIR / "cliente_estandar"
    out.mkdir(parents=True, exist_ok=True)

    jars = copy_mods(src_mods, out / "mods", set())
    copy_shared_dirs(out, include_resourcepacks=True)
    shutil.copy2(INSTANCE_DIR / "options.txt", out / "options.txt")
    write_manifest(out / "manifest_mods.txt", jars, "Cliente Estandar HTFC4 Custom")

    write_lf(
        out / "LEEME_CLIENTE_ESTANDAR.md",
        "\n".join(
            [
                "# Cliente Perfil Estandar — HardRock TFC 4 Custom PVP",
                "",
                f"- **Minecraft / Forge:** `1.20.1` / `{FORGE_VERSION}`",
                f"- **Mods incluidos:** `{len(jars)}` (experiencia visual, audio y shaders completos)",
                "- **RAM recomendada en launcher:** `8192 MB` a `10240 MB` (`8-10 GB`)",
                "",
                "## Instalacion en CurseForge / Prism Launcher",
                f"1. Crea una instancia vacia de **Minecraft 1.20.1** con **Forge {FORGE_VERSION.split('-')[1]}**.",
                "2. Copia el contenido completo de esta carpeta (`mods/`, `config/`, `defaultconfigs/`, `kubejs/`, `resourcepacks/`, `options.txt`) dentro de la carpeta de tu instancia.",
                "3. Asigna entre `8 GB` y `10 GB` de RAM en los ajustes Java 17 del launcher.",
                "",
                "## Controles y paquetes de recursos clave",
                "- **`K`**: Abrir arboles de habilidades (`Pufferfish's Skills`).",
                "- **`F8`**: Activar / desactivar shaders (`Oculus`).",
                "- **Resource Packs activos en `options.txt`**: `TFC_Custom_Base_EN` + `TFC_Custom_Guias_ES` (mantiene JEI en ingles y Field Guide/libros en espanol).",
                "",
            ]
        ),
    )
    return jars


def build_client_lite(src_mods: Path) -> list[str]:
    """Genera distribucion/cliente_lite/."""
    out = DIST_DIR / "cliente_lite"
    out.mkdir(parents=True, exist_ok=True)

    jars = copy_mods(src_mods, out / "mods", set(LITE_EXCLUDE_HEAVY_JARS))
    copy_shared_dirs(out, include_resourcepacks=True)
    tune_lite_options(INSTANCE_DIR / "options.txt", out / "options.txt")
    tune_lite_embeddium(out / "config" / "embeddium-options.json")
    write_manifest(out / "manifest_mods.txt", jars, "Cliente Lite HTFC4 Custom")

    excluded_bullets = "\n".join(f"- `{j}`" for j in LITE_EXCLUDE_HEAVY_JARS)
    write_lf(
        out / "LEEME_CLIENTE_LITE.md",
        "\n".join(
            [
                "# Cliente Perfil Lite — HardRock TFC 4 Custom PVP",
                "",
                f"- **Minecraft / Forge:** `1.20.1` / `{FORGE_VERSION}`",
                f"- **Mods incluidos:** `{len(jars)}` (**100% compatible** con el mismo servidor Linux y con jugadores en Perfil Estandar)",
                "- **RAM recomendada en launcher:** `6144 MB` a `8192 MB` (`6-8 GB`)",
                "",
                "## Diferencias frente al Perfil Estandar",
                "Se conservaron `Embeddium`, `EntityCulling`, `ImmediatelyFast`, `ModernFix`, `FerriteCore`, `FpsReducer2` y los 5 resourcepacks (incluyendo traduccion de guias al espanol y JEI en ingles), y se excluyeron unicamente los **7 mods pesados puramente visuales/audio del cliente**:",
                excluded_bullets,
                "",
                "Ademas `options.txt` viene preajustado para mejor rendimiento (`renderDistance:6`, `simulationDistance:5`, `particles:2`, `renderClouds:\"false\"`, `entityShadows:false`, `graphicsMode:0`, `mipmapLevels:2`, `biomeBlendRadius:1`), manteniendo **`K` = Arboles de Habilidades** y los resourcepacks activos.",
                "",
                "## Instalacion",
                f"1. Crea una instancia de **Minecraft 1.20.1** con **Forge {FORGE_VERSION.split('-')[1]}**.",
                "2. Copia todo el contenido de esta carpeta (`mods/`, `config/`, `defaultconfigs/`, `kubejs/`, `resourcepacks/`, `options.txt`) en tu instancia.",
                "3. Asigna entre `6 GB` y `8 GB` de RAM en Java 17.",
                "",
            ]
        ),
    )
    return jars


def main() -> None:
    src_mods = INSTANCE_DIR / "mods"
    assert src_mods.is_dir(), f"No existe {src_mods}"
    existing_jars = {p.name for p in src_mods.iterdir() if p.is_file() and p.suffix.lower() == ".jar"}

    for jar in SERVER_EXCLUDE_CLIENT_JARS:
        assert jar in existing_jars, f"Jar de exclusion servidor no encontrado: {jar}"
    for jar in LITE_EXCLUDE_HEAVY_JARS:
        assert jar in existing_jars, f"Jar de exclusion lite no encontrado: {jar}"

    if DIST_DIR.exists():
        shutil.rmtree(DIST_DIR)
    DIST_DIR.mkdir(parents=True, exist_ok=True)

    srv_jars = build_server_linux(src_mods)
    std_jars = build_client_standard(src_mods)
    lite_jars = build_client_lite(src_mods)

    print(f"servidor_linux: {len(srv_jars)} jars")
    print(f"cliente_estandar: {len(std_jars)} jars")
    print(f"cliente_lite: {len(lite_jars)} jars")


if __name__ == "__main__":
    main()
