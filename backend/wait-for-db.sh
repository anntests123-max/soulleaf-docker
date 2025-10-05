#!/bin/sh
set -e

host="database"
port="1433"
timeout=60

echo "Waiting for database to be ready..."
until timeout 1 bash -c "echo > /dev/tcp/$host/$port" 2>/dev/null; do
  timeout=$((timeout - 1))
  if [ $timeout -eq 0 ]; then
    echo "Database is not ready, giving up!"
    exit 1
  fi
  echo "Waiting for database... ($timeout seconds remaining)"
  sleep 1
done

echo "Database is ready! Running migrations..."
dotnet ef database update

echo "Starting application..."
exec dotnet Soulleaf.dll