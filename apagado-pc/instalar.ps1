# Samuel OS - Instalador del boton Apagar (Fase 115)
# Se ejecuta UNA vez en la computadora de Samuel (doble clic en Instalar-apagado.bat).
# 1) Copia apagar.ps1 a una carpeta local (no depende de Google Drive).
# 2) Registra la direccion samuel-apagar:// para el usuario actual (no pide administrador).
# 3) Opcional: hace que el boton fisico de encendido APAGUE la computadora.
$ErrorActionPreference = 'Stop'

$origen = Join-Path $PSScriptRoot 'apagar.ps1'
if (-not (Test-Path $origen)) {
    Write-Host 'No encuentro apagar.ps1 junto a este instalador.' -ForegroundColor Red
    exit 1
}

$destDir = Join-Path $env:LOCALAPPDATA 'SamuelOS'
New-Item -ItemType Directory -Force -Path $destDir | Out-Null
$dest = Join-Path $destDir 'apagar.ps1'
Copy-Item $origen $dest -Force

$clave = 'HKCU:\Software\Classes\samuel-apagar'
New-Item -Path $clave -Force | Out-Null
Set-ItemProperty -Path $clave -Name '(default)' -Value 'URL:Samuel OS Apagar'
New-ItemProperty -Path $clave -Name 'URL Protocol' -Value '' -PropertyType String -Force | Out-Null
New-Item -Path "$clave\shell\open\command" -Force | Out-Null
$cmd = 'powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "' + $dest + '" "%1"'
Set-ItemProperty -Path "$clave\shell\open\command" -Name '(default)' -Value $cmd

Write-Host ''
Write-Host 'Listo: el boton Apagar de Samuel OS ya funciona en esta computadora.' -ForegroundColor Green
Write-Host 'La primera vez que se use, Chrome va a preguntar si abre "Samuel OS Apagar":'
Write-Host 'marcar "Permitir siempre" y aceptar.'
Write-Host ''

$resp = Read-Host 'Queres que el boton FISICO de encendido tambien APAGUE la computadora? (S/N)'
if ($resp -match '^[sS]') {
    powercfg /setacvalueindex SCHEME_CURRENT SUB_BUTTONS PBUTTONACTION 3
    powercfg /setdcvalueindex SCHEME_CURRENT SUB_BUTTONS PBUTTONACTION 3
    powercfg /setactive SCHEME_CURRENT
    Write-Host 'Hecho: al apretar el boton de encendido, Windows se apaga normalmente.' -ForegroundColor Green
} else {
    Write-Host 'Se deja el boton fisico como estaba.'
}
