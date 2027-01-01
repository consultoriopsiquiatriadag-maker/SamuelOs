# Samuel OS - Desinstalador del boton Apagar (Fase 115)
# Quita la direccion samuel-apagar:// y la carpeta local. Opcionalmente deja el boton fisico en "Suspender".
$ErrorActionPreference = 'SilentlyContinue'

Remove-Item -Path 'HKCU:\Software\Classes\samuel-apagar' -Recurse -Force
Remove-Item -Path (Join-Path $env:LOCALAPPDATA 'SamuelOS') -Recurse -Force

Write-Host 'Se quito el boton Apagar de Samuel OS de esta computadora.' -ForegroundColor Green

$resp = Read-Host 'Queres que el boton FISICO de encendido vuelva a SUSPENDER (modo normal)? (S/N)'
if ($resp -match '^[sS]') {
    powercfg /setacvalueindex SCHEME_CURRENT SUB_BUTTONS PBUTTONACTION 1
    powercfg /setdcvalueindex SCHEME_CURRENT SUB_BUTTONS PBUTTONACTION 1
    powercfg /setactive SCHEME_CURRENT
    Write-Host 'Hecho.' -ForegroundColor Green
}
