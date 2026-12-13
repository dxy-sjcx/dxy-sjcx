@echo off
echo Starting local preview server at http://localhost:8000 ...
echo Press Ctrl+C in this window to stop the server.
start "" http://localhost:8000
python -m http.server 8000
