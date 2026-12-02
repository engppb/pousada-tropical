# Gera o ladder do vídeo do hero (1080p / 720p / 480p) + posters.
# Uso:  npm run reencode
# Requer ffmpeg no PATH (winget install Gyan.FFmpeg) ou variável FFMPEG apontando para o .exe.
param(
  [string]$Source = "src-video/hero-source.mp4",
  [string]$OutDir = "public/assets/video",
  [double]$Seconds = 8.0
)

$ErrorActionPreference = "Stop"
$ff = if ($env:FFMPEG) { $env:FFMPEG } else { "ffmpeg" }

if (-not (Test-Path $Source)) {
  Write-Host "Fonte nao encontrada: $Source" -ForegroundColor Red
  Write-Host "Coloque o clipe original em src-video/hero-source.mp4 ou passe -Source <arquivo>."
  exit 1
}

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

# Loop perfeito: trecho + trecho revertido, sem corte na emenda.
$graph = "[0:v]trim=0:$Seconds,setpts=PTS-STARTPTS,hqdn3d=2:2:8:8,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]"

function Encode([string]$name, [string]$scale, [string]$crf, [string]$level) {
  $scaleArg = if ($scale) { "scale=$scale`:flags=lanczos," } else { "" }
  $g = "[0:v]trim=0:$Seconds,setpts=PTS-STARTPTS,hqdn3d=2:2:8:8,${scaleArg}split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]"
  & $ff -y -i $Source -filter_complex $g -map "[v]" -an `
    -c:v libx264 -preset slow -crf $crf -pix_fmt yuv420p -profile:v high -level $level `
    -g 48 -movflags +faststart (Join-Path $OutDir $name)
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg falhou em $name" }
}

Encode "hero-1080.mp4" ""        "31" "4.0"
Encode "hero-720.mp4"  "1280:720" "30" "4.0"
Encode "hero-480.mp4"  "854:480"  "29" "3.1"

# Posters extraidos do proprio 1080p
& $ff -y -ss 4 -i (Join-Path $OutDir "hero-1080.mp4") -frames:v 1 -vf "scale=1600:-2" -q:v 3 (Join-Path $OutDir "hero-poster-1600.jpg")
& $ff -y -ss 4 -i (Join-Path $OutDir "hero-1080.mp4") -frames:v 1 -vf "scale=960:-2"  -q:v 5 (Join-Path $OutDir "hero-poster-960.jpg")

Get-ChildItem $OutDir | Select-Object Name, @{n = 'MB'; e = { [math]::Round($_.Length / 1MB, 2) } } | Format-Table
