$models = @{
    "Toyota Corolla" = "toyota-corolla"
    "Honda Civic" = "honda-civic"
    "Ford EcoSport" = "ford-ecosport"
    "Chevrolet Onix" = "chevrolet-onix"
    "Volkswagen Golf" = "volkswagen-golf"
    "BMW X3" = "bmw-x3"
    "Mercedes-Benz Classe C" = "mercedes-benz-classe-c"
    "Audi A3" = "audi-a3"
    "Nissan Sentra" = "nissan-sentra"
    "Hyundai HB20" = "hyundai-hb20"
    "Toyota Hilux" = "toyota-hilux"
    "Honda HR-V" = "honda-hr-v"
}

$result = @{}
foreach ($model in $models.Keys) {
    $search = $models[$model] -replace '-', '%20'
    try {
        $uri = "https://www.pexels.com/search/$search"
        $content = Invoke-WebRequest -Uri $uri -TimeoutSec 10
        $matches = [regex]::Matches($content.Content, 'src="https://images\.pexels\.com/photos/[^"]*\.jpeg[^"]*"')
        $urls = $matches | ForEach-Object { $_.Groups[0].Value -replace 'src="', '' -replace '"', '' } | Select-Object -First 2
        $result[$model] = $urls
    } catch {
        $result[$model] = @()
    }
}
$result | ConvertTo-Json -Depth 10