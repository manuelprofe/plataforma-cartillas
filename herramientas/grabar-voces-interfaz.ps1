# Graba con ElevenLabs la voz de la interfaz: bienvenida, casa del nino y videos para repasar (unos 6.000 caracteres).
# La clave se pide aqui (no se ve al escribirla) y solo vive mientras corre este script.
Set-Location (Split-Path $PSScriptRoot -Parent)
$segura = Read-Host "Pega tu clave de ElevenLabs y pulsa Enter (no se vera al pegarla)" -AsSecureString
$clave = [Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($segura)).Trim()
if (-not $clave) { Write-Host "No pegaste nada; no se hizo nada." -ForegroundColor Yellow; exit 1 }
$env:ELEVENLABS_API_KEY = $clave
$env:PYTHONIOENCODING = "utf-8"
python herramientas\generar_voz_interfaz.py
if ($LASTEXITCODE -ne 0) { Write-Host "Fallo (codigo $LASTEXITCODE). Copia lo de arriba y pasamelo." -ForegroundColor Red }
Remove-Item Env:\ELEVENLABS_API_KEY -ErrorAction SilentlyContinue
Write-Host "`nListo. Avisame para revisar y subir." -ForegroundColor Green
