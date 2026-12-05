# ESP32 Middleware

Este proyecto es un middleware o puente entre el ESP32 - Wokwi y Google Apps Script.

## Qué hace

Recibe una petición POST que le envía ESP32 y, automáticamente, se encarga de mandarle esa información a Google Apps Script para guardarla en Google Sheets.

## Cómo funciona

1. El ESP32 le manda un POST al servidor.
2. El servidor recibe los datos.
3. El servidor los reenvía a Google Apps Script.
4. El servidor le devuelve la respuesta a la ESP32.

## Uso

Cuando el ESP32 tenga los datos listos para enviar, solo hace un POST a este servidor y el resto se hace solo.

