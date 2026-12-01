#!/usr/bin/env bash
set -euo pipefail

FORGE_VERSION="1.20.1-47.4.13"
INSTALLER_JAR="forge-${FORGE_VERSION}-installer.jar"
INSTALLER_URL="https://maven.minecraftforge.net/net/minecraftforge/forge/1.20.1-47.4.13/forge-1.20.1-47.4.13-installer.jar"
UNIX_ARGS="libraries/net/minecraftforge/forge/${FORGE_VERSION}/unix_args.txt"

if ! command -v java >/dev/null 2>&1; then
  echo "ERROR: Java 17 no esta instalado. Instala openjdk-17-jre-headless."
  exit 1
fi

JAVA_MAJOR=$(java -version 2>&1 | awk -F'"' '/version/ {print $2}' | cut -d. -f1)
if [[ "${JAVA_MAJOR}" != "17" ]]; then
  echo "ADVERTENCIA: Se recomienda Java 17 para Forge 1.20.1 (detectado: Java ${JAVA_MAJOR})."
fi

if [[ ! -f "${UNIX_ARGS}" ]]; then
  echo "Instalando servidor Forge ${FORGE_VERSION}..."
  if [[ ! -f "${INSTALLER_JAR}" ]]; then
    if command -v curl >/dev/null 2>&1; then
      curl -fsSL -o "${INSTALLER_JAR}" "${INSTALLER_URL}"
    elif command -v wget >/dev/null 2>&1; then
      wget -q -O "${INSTALLER_JAR}" "${INSTALLER_URL}"
    else
      echo "ERROR: Se requiere curl o wget para descargar ${INSTALLER_JAR}."
      exit 1
    fi
  fi
  java -jar "${INSTALLER_JAR}" --installServer
fi

exec java @user_jvm_args.txt @"${UNIX_ARGS}" nogui "$@"
