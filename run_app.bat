@echo off
echo Starting local web server for your E-Commerce React App...
start http://localhost:8000
python -m http.server 8000
pause
