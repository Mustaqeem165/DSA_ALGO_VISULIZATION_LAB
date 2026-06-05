@echo off
echo ===================================================
echo   Linked List Platform - Wasm Compilation Script
echo ===================================================

:: Check for emcc
where emcc >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] emcc not found. Please run 'emsdk_env.bat' first.
    pause
    exit /b
)

echo [1/3] Compiling Singly Linked List...
call emcc cpp/singly_linked_list.cpp -o assets/js/singly.js -s EXPORTED_FUNCTIONS="['_insert_start','_insert_end','_delete_start','_display_list','_main']" -s EXPORTED_RUNTIME_METHODS="['ccall','cwrap']"

echo [2/3] Compiling Circular Linked List...
call emcc cpp/circular_linked_list.cpp -o assets/js/circular.js -s EXPORTED_FUNCTIONS="['_c_insert_start','_c_insert_end','_c_delete_start','_c_display_list','_main']" -s EXPORTED_RUNTIME_METHODS="['ccall','cwrap']"

echo [3/3] Compiling Doubly Linked List...
call emcc cpp/doubly_linked_list.cpp -o assets/js/doubly.js -s EXPORTED_FUNCTIONS="['_d_insert_start','_d_insert_end','_d_delete_start','_d_display_list','_main']" -s EXPORTED_RUNTIME_METHODS="['ccall','cwrap']"

echo ===================================================
echo   Compilation Complete! Modules are in assets/js/
echo ===================================================
pause
