#!/usr/bin/env bash
set -euo pipefail

FILE="$1"
BRAND="$HOME/projects/branding/brandbook.txt"
OUT="/tmp/$(basename "$FILE").new"

if [ ! -f "$OPENAI_API_KEY" ]; then echo "❌ Brak OPENAI_API_KEY"; exit 1; fi
[ -f "$FILE" ] || { echo "❌ Nie znaleziono pliku $FILE"; exit 1; }
[ -f "$BRAND" ] || { echo "❌ Brak brandbooka $BRAND"; exit 1; }

jq -n \
  --arg brand "$(cat "$BRAND")" \
  --arg code "$(cat "$FILE")" \
  '{
    model: "gpt-4o",
    temperature: 0,
    messages: [
      {
        role: "system",
        content: "Jesteś precyzyjnym asystentem UI. Przepisz plik Reacta zachowując logikę i API, ale zastosuj design z brandbooka Vortex. Użyj tokenów kolorów (--primary, --accent, --foreground itd.), font Inter, cienie soft, promienie 8px. Nie pisz komentarzy ani kod fences, tylko pełny plik .tsx."
      },
      { role: "user", content: "=== BRANDBOOK ===\n\($brand)\n=== PLIK ===\n\($code)" }
    ]
  }' |
curl -sS https://api.openai.com/v1/chat/completions \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d @- |
jq -r '.choices[0].message.content' > "$OUT"

echo "✅ Wygenerowano: $OUT"
