---
title: "Paso 1: Instalación de SKLauncher y Java 21"
description: "Guía paso a paso para instalar Java 21 (Adoptium) y SKLauncher en Windows, listo para jugar Minecraft con mods"
emoji: "🚀"
category: "Instalacion"
image: "/images/docs/install-sk/sklauncher.png"
---

# Guía de Instalación: SKLauncher y Java 21

## Requisitos
- Windows 7 o superior
- Conexión a internet
- 500 MB libres en disco

---

## Paso 1: Instalar Java 21 (Adoptium)

### Descargar Java 21
1. Visite: https://adoptium.net/
2. Seleccione:
   - Versión: 21 - LTS
   - Sistema: Windows
   - Arquitectura: x64
3. Haga clic en Download .msi

### Instalar Java
1. Abra el archivo `.msi`
2. Permita cambios si Windows lo solicita
3. En el instalador:
   - Next → aceptar licencia → Next
   - Marque:
     - Set JAVA_HOME
     - JavaSoft registry keys
     - Add to PATH
   - Install → Finish

### Verificar Java
1. Presione Windows + R, escriba `cmd` y Enter
2. Ejecute:

```
   java -version
```
4. Debería ver algo similar a:
```
   openjdk version "21.0.x" 2025-xx-xx
   OpenJDK Runtime Environment Temurin-21...
```
5. Si ve este mensaje, ¡Java está correctamente instalado! Cierre la consola.

## Paso 2: Instalar SKLauncher

### Descargar SKLauncher
1. Visite: https://skmedix.pl/sklauncher
2. Haga clic en Download for Windows  
> ⚠️ No me hago responsable si SKLauncher resulta tener virueses, es el precio a pagar por la pirateria en caso de que todo salga desastroso. 

### Instalar SKLauncher
1. Ejecute `SKlauncher.exe` como administrador
2. Si Windows o antivirus alerta: Más información → Ejecutar de todos modos
3. Instale:
   - Seleccione idioma
   - Acepte términos
   - Carpeta de instalación predeterminada
   - Instalar → Finalizar

### Configuración Inicial
1. Seleccione idioma y acepte términos
2. Iniciar sesión:
   - Sin cuenta: modo Offline → agregar nombre de usuario y me escriben en Whatsapp para agregarlos a la lista blanca (sorry Maka)


## Problemas Comunes

- "Java no encontrado": Reinstale Java 21 y agregue al PATH
- Antivirus bloquea SKLauncher: Agregue a excepciones


### Próximo Paso
[Paso 2: Neoforge](/docs/neoforge)
