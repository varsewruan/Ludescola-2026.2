@echo off
rem Clique duas vezes para abrir o jogo no navegador. Ele recarrega sozinho a cada mudança no .twee.
rem Para o modo teste (painel de variáveis), rode: jogar.cmd --teste
cd /d "%~dp0"
node tools\dev.js %*
pause
