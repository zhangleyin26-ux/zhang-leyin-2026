$ErrorActionPreference = "Stop"
$url = "http://127.0.0.1:8765/"

try {
  $health = Invoke-RestMethod -Uri "$url`__health" -TimeoutSec 1
} catch {
  Write-Output "Puzzle Editor is not running."
  exit 0
}

if ($health.app -ne "mijing-puzzle-editor") {
  throw "Port 8765 is in use by another application."
}

Invoke-RestMethod `
  -Uri "$url`__shutdown" `
  -Method Post `
  -TimeoutSec 2 | Out-Null

for ($attempt = 0; $attempt -lt 20; $attempt += 1) {
  Start-Sleep -Milliseconds 150
  try {
    Invoke-RestMethod -Uri "$url`__health" -TimeoutSec 1 | Out-Null
  } catch {
    Write-Output "Puzzle Editor stopped."
    exit 0
  }
}

throw "The puzzle editor did not stop within the expected time."
