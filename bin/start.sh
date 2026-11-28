#!/bin/sh
# Start the production server (port 2000 by default; override with PORT)
PORT="${PORT:-2000}"
echo "Starting AWOL on port $PORT..."
exec npx next start -p "$PORT"
