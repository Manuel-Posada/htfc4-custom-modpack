#!/usr/bin/env bash
# Script de arranque para servidor dedicado Forge 1.20.1 (47.4.13) en Linux
# Hardware objetivo: Intel Core i7 12.a gen | 16 GB RAM | Pico de 6 jugadores
# Asignacion JVM: 9 GB RAM (deja ~7 GB libres para Linux y cache de disco)

set -euo pipefail

JAVA_BIN="${JAVA_BIN:-java}"
MIN_RAM="8G"
MAX_RAM="9G"

JVM_ARGS=(
  "-Xms${MIN_RAM}"
  "-Xmx${MAX_RAM}"
  "-XX:+UseG1GC"
  "-XX:+ParallelRefProcEnabled"
  "-XX:MaxGCPauseMillis=130"
  "-XX:+UnlockExperimentalVMOptions"
  "-XX:+DisableExplicitGC"
  "-XX:+AlwaysPreTouch"
  "-XX:G1NewSizePercent=30"
  "-XX:G1MaxNewSizePercent=40"
  "-XX:G1HeapRegionSize=16M"
  "-XX:G1ReservePercent=20"
  "-XX:G1HeapWastePercent=5"
  "-XX:G1MixedGCCountTarget=4"
  "-XX:InitiatingHeapOccupancyPercent=15"
  "-XX:G1MixedGCLiveThresholdPercent=90"
  "-XX:G1RSetUpdatingPauseTimePercent=5"
  "-XX:SurvivorRatio=32"
  "-XX:+PerfDisableSharedMem"
  "-XX:MaxTenuringThreshold=1"
  "-Dusing.aikars.flags=https://mcflags.emc.gs"
  "-Daikars.new.flags=true"
)

echo "Iniciando servidor TerraFirmaCraft Custom 1.20.1 (${MIN_RAM}-${MAX_RAM})..."
exec "${JAVA_BIN}" "${JVM_ARGS[@]}" @libraries/net/minecraftforge/forge/1.20.1-47.4.13/unix_args.txt nogui "$@"
