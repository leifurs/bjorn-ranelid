<#
.SYNOPSIS
  Laddar upp filer till bjornranelid.se via FTPS med inloggning från lokal .env-fil.
.EXAMPLE
  .\scripts\deploy-ftps.ps1 index.html bocker.html assets/js/books-data.js
  .\scripts\deploy-ftps.ps1            # laddar upp ändrade/nya webbfiler från git status + senaste commit
#>
param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$Files
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$envFile = Join-Path $root ".env"

if (-not (Test-Path $envFile)) {
  Write-Error "Saknar .env i projektroten ($envFile). Skapa .env med FTPS_HOST, FTPS_USER och FTPS_PASS."
  exit 1
}

$cfg = @{}
Get-Content $envFile | ForEach-Object {
  $line = $_.Trim()
  if ($line -and -not $line.StartsWith("#") -and $line.Contains("=")) {
    $idx = $line.IndexOf("=")
    $k = $line.Substring(0, $idx).Trim()
    $v = $line.Substring($idx + 1).Trim()
    $cfg[$k] = $v
  }
}

$ftpsHost = $cfg["FTPS_HOST"]
$ftpsUser = $cfg["FTPS_USER"]
$ftpsPass = $cfg["FTPS_PASS"]

if (-not $ftpsHost -or -not $ftpsUser -or -not $ftpsPass) {
  Write-Error "FTPS_HOST, FTPS_USER eller FTPS_PASS saknas i .env."
  exit 1
}

if (-not $Files -or $Files.Count -eq 0) {
  Write-Error "Ange minst en fil att ladda upp, t.ex.: .\scripts\deploy-ftps.ps1 bocker.html assets/js/books-data.js"
  exit 1
}

Push-Location $root
try {
  foreach ($raw in $Files) {
    $f = $raw.Replace("\", "/").TrimStart("./")
    if (-not (Test-Path $f)) {
      Write-Error "Filen finns inte: $f"
      exit 1
    }
    $url = "ftp://$ftpsHost/$f"
    curl.exe -sS --ssl-reqd --ftp-create-dirs --user "${ftpsUser}:${ftpsPass}" -T $f $url
    if ($LASTEXITCODE -ne 0) {
      Write-Host "Provar $f igen med --ftp-ssl-control..."
      curl.exe -sS --ftp-ssl-control --ftp-create-dirs --user "${ftpsUser}:${ftpsPass}" -T $f $url
    }
    if ($LASTEXITCODE -ne 0) {
      Write-Error "Uppladdning misslyckades för $f (exit $LASTEXITCODE)"
      exit $LASTEXITCODE
    }
    Write-Host "OK: $f -> https://bjornranelid.se/$f"
  }
} finally {
  Pop-Location
}
