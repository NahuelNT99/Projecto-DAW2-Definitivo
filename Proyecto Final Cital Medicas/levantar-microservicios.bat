@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion

REM =====================================================
REM  CITAS MEDICAS - Levantar todos los microservicios
REM  Ejecutar este archivo desde la carpeta:
REM  Proyecto Final Cital Medicas
REM =====================================================

set "BASE_DIR=%~dp0"

echo.
echo ==============================================
echo   CITAS MEDICAS - INICIANDO MICROSERVICIOS
echo ==============================================
echo.
echo Carpeta base: %BASE_DIR%
echo.

REM -----------------------------------------------------
REM  1. Intentar levantar RabbitMQ con Docker
REM -----------------------------------------------------
echo [0/6] Verificando RabbitMQ...
where docker >nul 2>nul
if %errorlevel%==0 (
    docker ps -a --format "{{.Names}}" | findstr /R /C:"^rabbitmq$" >nul 2>nul
    if !errorlevel!==0 (
        echo Ya existe el contenedor rabbitmq. Intentando iniciarlo...
        docker start rabbitmq >nul 2>nul
    ) else (
        echo Creando contenedor rabbitmq...
        docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management >nul 2>nul
    )
    echo RabbitMQ listo o iniciando en segundo plano.
    echo Panel: http://localhost:15672  usuario: guest  clave: guest
) else (
    echo Docker no esta disponible. Si RabbitMQ ya esta instalado, puedes continuar.
    echo Si no, levantalo manualmente antes de crear citas.
)

echo.
timeout /t 5 /nobreak >nul

REM -----------------------------------------------------
REM  2. Levantar servicios en orden
REM -----------------------------------------------------

call :startService "discovery-service" "01 - discovery-service / Eureka" 20
call :startService "auth-service" "02 - auth-service" 8
call :startService "medical-service" "03 - medical-service" 8
call :startService "appointment-service" "04 - appointment-service" 8
call :startService "notification-service" "05 - notification-service" 6
call :startService "api-gateway" "06 - api-gateway" 0

echo.
echo ==============================================
echo   TODOS LOS MICROSERVICIOS FUERON LANZADOS
echo ==============================================
echo.
echo Revisa Eureka en:
echo   http://localhost:8761
echo.
echo Consume el sistema desde el API Gateway:
echo   http://localhost:8080/api/auth/register
echo   http://localhost:8080/api/auth/authenticate
echo   http://localhost:8080/api/doctors
echo   http://localhost:8080/api/appointments
echo.
echo IMPORTANTE:
echo - No cierres las ventanas negras que se abrieron.
echo - Si un servicio falla, revisa su ventana para ver el error.
echo - SQL Server debe estar levantado antes de usar los endpoints.
echo.
pause
exit /b

:startService
set "SERVICE_DIR=%~1"
set "WINDOW_TITLE=%~2"
set "WAIT_SECONDS=%~3"
set "SERVICE_PATH=%BASE_DIR%%SERVICE_DIR%"

echo.
echo Iniciando %WINDOW_TITLE%...

if not exist "%SERVICE_PATH%" (
    echo ERROR: No existe la carpeta: %SERVICE_PATH%
    goto :eof
)

if exist "%SERVICE_PATH%\mvnw.cmd" (
    start "%WINDOW_TITLE%" cmd /k "cd /d ""%SERVICE_PATH%"" && call mvnw.cmd spring-boot:run"
) else (
    start "%WINDOW_TITLE%" cmd /k "cd /d ""%SERVICE_PATH%"" && mvn spring-boot:run"
)

if not "%WAIT_SECONDS%"=="0" (
    echo Esperando %WAIT_SECONDS% segundos...
    timeout /t %WAIT_SECONDS% /nobreak >nul
)

goto :eof
