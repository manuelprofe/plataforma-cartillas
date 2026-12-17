# Graba las voces de Matematicas 0, Espanol 0 e Ingles 0 con ElevenLabs.
# La clave se pide aqui (no se ve al escribirla) y solo vive mientras corre este script.
Set-Location (Split-Path $PSScriptRoot -Parent)
$segura = Read-Host "Pega tu clave de ElevenLabs y pulsa Enter (no se vera al pegarla)" -AsSecureString
$clave = [Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($segura)).Trim()
if (-not $clave) { Write-Host "No pegaste nada; no se hizo nada." -ForegroundColor Yellow; exit 1 }
$env:ELEVENLABS_API_KEY = $clave
$env:PYTHONIOENCODING = "utf-8"
foreach ($c in @("matematicas-0", "espanol-0", "ingles-0")) {
    Write-Host "`n=== $c ===" -ForegroundColor Cyan
    python herramientas\generar_voz.py "public\cartillas\$c"
    if ($LASTEXITCODE -ne 0) { Write-Host "Fallo en $c (codigo $LASTEXITCODE). Copia lo de arriba y pasamelo." -ForegroundColor Red; break }
}
Remove-Item Env:\ELEVENLABS_API_KEY -ErrorAction SilentlyContinue
Write-Host "`nListo. Avisame para revisar y subir." -ForegroundColor Green
