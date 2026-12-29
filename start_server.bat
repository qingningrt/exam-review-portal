@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

set "PORT=%~1"
if "%PORT%"=="" set "PORT=8080"
set "ROOT=%~dp0"
if "%ROOT:~-1%"=="\" set "ROOT=%ROOT:~0,-1%"

echo ========================================================
echo   期末复习冲刺总门户 - 本地静态服务器
echo ========================================================
echo   托管目录: %ROOT%
echo   本机测试: http://127.0.0.1:%PORT%
echo   51单片机: http://127.0.0.1:%PORT%/mcu51/index.html
echo   数据库站: http://127.0.0.1:%PORT%/db/index.html
echo --------------------------------------------------------
echo   SakuraLauncher 隧道建议配置:
echo     节点选择: 香港 / 日本 / 新加坡 (无备案域名勿选国内建站拦截节点)
echo     隧道类型: TCP
echo     本地 IP : 127.0.0.1
echo     本地端口: %PORT%
echo ========================================================
echo.

where caddy >nul 2>nul
if %ERRORLEVEL%==0 (
  echo [信息] 使用 Caddy 启动服务...
  caddy file-server --listen 127.0.0.1:%PORT% --root "%ROOT%"
  goto :end
)

where python >nul 2>nul
if %ERRORLEVEL%==0 (
  echo [信息] 使用 Python 启动服务...
  python -m http.server %PORT% --bind 127.0.0.1 --directory "%ROOT%"
  goto :end
)

where npx >nul 2>nul
if %ERRORLEVEL%==0 (
  echo [信息] 使用 npx http-server 启动服务...
  npx --yes http-server "%ROOT%" -a 127.0.0.1 -p %PORT% -g -c 3600
  goto :end
)

echo [错误] 未检测到 caddy、python 或 npx，请先安装其中任意一个后再双击运行！
pause

:end
endlocal
