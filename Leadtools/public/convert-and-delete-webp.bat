@echo off
setlocal
title Convert Images to WebP and Delete Non-WebP
cd /d "%~dp0"

:: Safety: only work inside an "images" folder next to this bat
if not exist "images\" (
    color 0C
    echo [ERROR] No "images" folder found next to this file.
    echo Put this .bat next to an "images" folder and run again.
    pause
    exit /b 1
)
set "TARGET=images"

:: Verify Python is available
where python >nul 2>nul
if errorlevel 1 (
    color 0C
    echo [ERROR] Python not found in PATH.
    echo Install Python from https://www.python.org/downloads/
    pause
    exit /b 1
)

:: Verify Pillow is available
python -c "import PIL" >nul 2>nul
if errorlevel 1 (
    color 0C
    echo [ERROR] Pillow is not installed.
    echo Run: python -m pip install Pillow
    pause
    exit /b 1
)

:: Create a temporary Python script (line by line)
set "PYSCRIPT=%TEMP%\__convert_and_delete_%RANDOM%.py"
if exist "%PYSCRIPT%" del /q "%PYSCRIPT%"
echo import os >> "%PYSCRIPT%"
echo from PIL import Image >> "%PYSCRIPT%"
echo folder = r'%TARGET%' >> "%PYSCRIPT%"
echo exts = ['.png', '.jpg', '.jpeg', '.bmp', '.gif', '.tiff', '.tif'] >> "%PYSCRIPT%"
echo webp_ext = '.webp' >> "%PYSCRIPT%"
echo to_delete = [] >> "%PYSCRIPT%"
echo count = 0 >> "%PYSCRIPT%"
echo for name in os.listdir(folder): >> "%PYSCRIPT%"
echo     ext = os.path.splitext(name)[1].lower() >> "%PYSCRIPT%"
echo     src = os.path.join(folder, name) >> "%PYSCRIPT%"
echo     if ext in exts: >> "%PYSCRIPT%"
echo         dst = os.path.join(folder, os.path.splitext(name)[0] + webp_ext) >> "%PYSCRIPT%"
echo         try: >> "%PYSCRIPT%"
echo             with Image.open(src) as im: >> "%PYSCRIPT%"
echo                 im.save(dst, 'WEBP') >> "%PYSCRIPT%"
echo             print('Converted:', name) >> "%PYSCRIPT%"
echo             count += 1 >> "%PYSCRIPT%"
echo             to_delete.append(src) >> "%PYSCRIPT%"
echo         except Exception as e: >> "%PYSCRIPT%"
echo             print('Failed:', name, '-', e) >> "%PYSCRIPT%"
echo     elif ext != webp_ext: >> "%PYSCRIPT%"
echo         to_delete.append(src) >> "%PYSCRIPT%"
echo print('Done. Converted', count, 'file(s).') >> "%PYSCRIPT%"
echo for f in to_delete: >> "%PYSCRIPT%"
echo     try: >> "%PYSCRIPT%"
echo         os.remove(f) >> "%PYSCRIPT%"
echo         print('Deleted:', os.path.basename(f)) >> "%PYSCRIPT%"
echo     except Exception as e: >> "%PYSCRIPT%"
echo         print('Failed to delete:', f, '-', e) >> "%PYSCRIPT%"
echo print('All done.') >> "%PYSCRIPT%"

:: Run the Python script
python "%PYSCRIPT%"

:: Clean up
del /q "%PYSCRIPT%" >nul 2>nul

echo.
echo [OK] Conversion and cleanup process completed.
pause