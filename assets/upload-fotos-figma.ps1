# Sobe as 4 fotos das maquinas para o arquivo Figma "USICOCO - Site Institucional"
# fileKey: 2woGwzx3GVcQ5ysti2NFxJ
# Pagina de destino: "00 - Assets (fotos das maquinas)" (id 0:1)
#
# >>> URLS GERADAS AGORA. VALIDADE: 10 MINUTOS. RODE JA. <<<
# Cada URL e de uso unico. Se expirar, peca ao ui-designer para rodar
# upload_assets de novo e regerar este arquivo.
#
# Uso:
#   powershell -ExecutionPolicy Bypass -File C:\Users\Usuario\Desktop\Usicoco_site\assets\upload-fotos-figma.ps1

$ErrorActionPreference = 'Stop'
$base = 'C:\Users\Usuario\Desktop\Usicoco_site\src\assets\fotos'

# A ordem e a mesma das submitUrl retornadas por upload_assets,
# e tambem a ordem das etapas 01->04 da linha de producao.
$jobs = @(
    @{ etapa = '01'; file = 'desfibrador-de-cascas.png';           url = 'https://mcp.figma.com/mcp/upload/6c3bc4d8-eff2-4e58-9846-42e447f51c93/submit?scaleMode=FIT&currentPageId=0%3A1' },
    @{ etapa = '02'; file = 'classificador-de-fibras-de-coco.png'; url = 'https://mcp.figma.com/mcp/upload/feb7c201-cd87-4d20-a77c-fb0fef7898bc/submit?scaleMode=FIT&currentPageId=0%3A1' },
    @{ etapa = '03'; file = 'peneira-rotativa.png';                url = 'https://mcp.figma.com/mcp/upload/68aa492a-b249-4abd-a714-10f957d9629d/submit?scaleMode=FIT&currentPageId=0%3A1' },
    @{ etapa = '04'; file = 'prensa.png';                          url = 'https://mcp.figma.com/mcp/upload/815ecc80-3dc8-433d-a674-2b2682fcaa74/submit?scaleMode=FIT&currentPageId=0%3A1' }
)

if (-not (Test-Path $base)) {
    Write-Host "Pasta nao encontrada: $base" -ForegroundColor Red
    Write-Host "Ajuste a variavel \$base no topo do script." -ForegroundColor Yellow
    exit 1
}

$falhas = 0
foreach ($j in $jobs) {
    $path = Join-Path $base $j.file
    if (-not (Test-Path $path)) {
        Write-Host "FALTANDO: $path" -ForegroundColor Red
        $falhas++
        continue
    }
    Write-Host "Etapa $($j.etapa) - enviando $($j.file) ..." -ForegroundColor Cyan
    try {
        $resp = & curl.exe -s -S --fail-with-body -X POST -F "file=@$path;type=image/png" $j.url
        Write-Host $resp
    } catch {
        Write-Host "ERRO no envio de $($j.file): $_" -ForegroundColor Red
        $falhas++
    }
    Write-Host ""
}

if ($falhas -gt 0) {
    Write-Host "$falhas envio(s) falharam. Se a mensagem citar URL expirada, peca URLs novas." -ForegroundColor Yellow
} else {
    Write-Host "Pronto. Confira a pagina '00 - Assets (fotos das maquinas)' no Figma." -ForegroundColor Green
    Write-Host "Depois avise o ui-designer para encaixar as fotos nos slots." -ForegroundColor Green
}
