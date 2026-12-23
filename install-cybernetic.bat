@echo off
setlocal
title CYBERNETIC - instalator
set "URL=https://raw.githubusercontent.com/DiscordThemeMaker-x/cybernetic/main/plugin/cyberneticSettings.ts"
set "VC=%USERPROFILE%\Vencord"
set "TMPF=%TEMP%\cyberneticSettings.download.ts"

echo.
echo  CYBERNETIC - instalator na plugina za Vencord
echo  ---------------------------------------------
echo.

if exist "%VC%\package.json" goto found
echo  Ne namiram Vencord v: "%VC%"
echo  Napishi patq do papkata Vencord i natisni Enter:
set "VC="
set /p "VC=  > "
if not defined VC goto novencord
set "VC=%VC:"=%"
if not exist "%VC%\package.json" goto novencord

:found
echo  Papka: "%VC%"
where curl.exe >nul 2>nul
if errorlevel 1 goto nocurl
where pnpm >nul 2>nul
if errorlevel 1 goto nopnpm

echo.
echo  [1/3] Svalqm plugina...
curl.exe -fsSL -o "%TMPF%" "%URL%"
if errorlevel 1 goto nodownload
findstr /c:"definePlugin" "%TMPF%" >nul
if errorlevel 1 goto nodownload
if not exist "%VC%\src\userplugins" mkdir "%VC%\src\userplugins"
move /y "%TMPF%" "%VC%\src\userplugins\cyberneticSettings.ts" >nul
if errorlevel 1 goto nocopy

cd /d "%VC%"
if errorlevel 1 goto nocopy
echo.
echo  [2/3] pnpm build...
call pnpm build
if errorlevel 1 goto nobuild

echo.
echo  [3/3] pnpm inject...
echo  Zatvori Discord napalno, predi da prodaljish, i ot ikonata do chasovnika.
pause
call pnpm inject
if errorlevel 1 goto noinject

echo.
echo  GOTOVO. Pusni Discord. Ako pluginat ne e vklyuchen:
echo  Settings - Vencord - Plugins - CyberneticSettings.
goto end

:novencord
echo.
echo  GRESHKA: v tazi papka nqma Vencord. Tryabva papkata s package.json.
goto end
:nocurl
echo.
echo  GRESHKA: nqma curl.exe. Toy e chast ot Windows 10 i 11.
goto end
:nopnpm
echo.
echo  GRESHKA: nqma pnpm. Instaliray go s: npm i -g pnpm
goto end
:nodownload
echo.
echo  GRESHKA: pluginat ne se svali. Proveri interneta i opitai pak.
echo  Nishto v Vencord ne e promeneno.
goto end
:nocopy
echo.
echo  GRESHKA: ne mozhah da zapisha v papkata na Vencord.
goto end
:nobuild
echo.
echo  GRESHKA: pnpm build ne mina. Vizh redovete po-gore.
echo  Ako e lipsvasht paket, pusni: pnpm install
goto end
:noinject
echo.
echo  GRESHKA: pnpm inject ne mina. Zatvori Discord i pusni faila pak.

:end
echo.
pause
endlocal
