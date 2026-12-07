[CmdletBinding()]
param(
  [switch]$NoBrowser
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$url = "http://127.0.0.1:8765/"
$healthUrl = "$url`__health"

function Test-EditorReady {
  try {
    $health = Invoke-RestMethod -Uri $healthUrl -TimeoutSec 1
    return $health.ok -eq $true -and $health.app -eq "mijing-puzzle-editor"
  } catch {
    return $false
  }
}

if (-not (Test-EditorReady)) {
  $node = Get-Command node.exe -ErrorAction Stop
  Start-Process `
    -FilePath $node.Source `
    -ArgumentList @("start-editor.mjs", "--no-browser") `
    -WorkingDirectory $root `
    -WindowStyle Hidden

  $ready = $false
  for ($attempt = 0; $attempt -lt 40; $attempt += 1) {
    Start-Sleep -Milliseconds 250
    if (Test-EditorReady) {
      $ready = $true
      break
    }
  }

  if (-not $ready) {
    throw "The puzzle editor server did not become ready at $url"
  }
}

if (-not $NoBrowser) {
  Start-Process $url
}

Write-Output "Puzzle Editor is running: $url"
