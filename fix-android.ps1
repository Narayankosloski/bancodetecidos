$ErrorActionPreference = "Stop"
$appId = "com.narayan.meuapp"

function Run($cmd) {
  Write-Host ">> $cmd" -ForegroundColor Cyan
  Invoke-Expression $cmd
  if ($LASTEXITCODE -ne 0) { throw "Falhou: $cmd" }
}

if (-not (Test-Path "android\app\google-services.json")) {
  throw "Falta android\app\google-services.json (baixe no Firebase e coloque em android\app\)"
}
if (-not (Select-String -Path "android\app\google-services.json" -Pattern $appId -Quiet)) {
  Write-Warning "O package_name do google-services.json não bate com $appId"
}

# 1. garante que o FirebaseAuthentication está configurado em capacitor.config.json
Copy-Item capacitor.config.json capacitor.config.json.bak -Force
@'
const fs = require('fs');
const raw = fs.readFileSync('capacitor.config.json', 'utf8').replace(/^\uFEFF/, '');
const c = JSON.parse(raw);
c.appId = 'com.narayan.meuapp';
c.plugins = c.plugins || {};
c.plugins.FirebaseAuthentication = { skipNativeAuth: true, providers: ['google.com'] };
fs.writeFileSync('capacitor.config.json', JSON.stringify(c, null, 2));
'@ | Set-Content merge-config.js -Encoding ASCII
Run "node merge-config.js"
Remove-Item merge-config.js

# 2. prepara a pasta www/ com todos os arquivos do site (incluindo bundles)
Run "npm run prepare-web"

# 3. sincroniza o projeto Android
Run "npx cap sync android"

# 4. gera os APKs de debug e release (assinado se keystore.properties existir)
Push-Location android
try {
  Run ".\gradlew.bat clean assembleDebug assembleRelease"
} finally {
  Pop-Location
}

# 5. reinstala no celular via USB (se houver aparelho conectado)
$apkPath = "android\app\build\outputs\apk\debug\app-debug.apk"
if (Test-Path "android\app\build\outputs\apk\release\app-release.apk") {
  $apkPath = "android\app\build\outputs\apk\release\app-release.apk"
}
$devices = adb devices | Select-String "\tdevice$"
if ($devices) {
  cmd /c "adb uninstall $appId >nul 2>nul"
  Run "adb install -r $apkPath"
} else {
  Write-Host "Nenhum celular conectado via USB. APK gerado em: $apkPath" -ForegroundColor Yellow
}

Write-Host "Pronto." -ForegroundColor Green