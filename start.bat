@echo off
echo Starting Niryat Kranti Interactive Web Server at http://localhost:8095 ...
start "" "http://localhost:8095"
python -m http.server 8095 --directory "%~dp0public"
