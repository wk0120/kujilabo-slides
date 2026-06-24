# Render a .pptx to per-slide PNGs for visual QA, using the installed PowerPoint (COM).
# Windows has no LibreOffice/pdftoppm by default, but Office is present — this is the
# reliable way to eyeball the deck before delivery.
#   powershell -File render-qa.ps1 -Pptx "C:\path\deck.pptx" -OutDir "C:\path\render"
param(
  [Parameter(Mandatory=$true)][string]$Pptx,
  [Parameter(Mandatory=$true)][string]$OutDir
)
$ErrorActionPreference = "Stop"
if (Test-Path $OutDir) { Remove-Item $OutDir -Recurse -Force }
New-Item -ItemType Directory $OutDir | Out-Null
$ppt = New-Object -ComObject PowerPoint.Application
$pres = $ppt.Presentations.Open($Pptx, $true, $false, $false)  # readonly, untitled, no window
foreach ($i in 1..$pres.Slides.Count) {
  $f = Join-Path $OutDir ("slide-{0:D2}.png" -f $i)
  $pres.Slides.Item($i).Export($f, "PNG", 1600, 900)
}
$n = $pres.Slides.Count
$pres.Close(); $ppt.Quit()
"Exported $n slides to $OutDir"
