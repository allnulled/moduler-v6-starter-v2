# Commont Format Parser L1

Parser multipropósito de nivel 1.

## Sintaxis soportadas

- Porcentaje:
   - `25%`
- Duración:
   - `1y 1mon 1d 1h 1min 1s 1ms`
- Diferencia temporal:
   - `+1y 1mon 1d 1h 1min 1s 1ms`
   - `-1y 1mon 1d 1h 1min 1s 1ms`
- Fecha y hora juntos:
   - `25/12/2027 05:00pm`
   - `2027/12/25 5`
- Fecha:
   - `25/12/2027`
   - `2027/12/25`
- Hora:
   - `10:00am`
   - `10:00pm`
   - `10am`
   - `10pm`
   - `10`
- Fracción:
   - `1/10`
   - `30/100`
   - `3/4`
- Puntos
   - `1p`
   - `100p`
   - `45p`

## En el código

En `Metricable_expression` están:

```pegjs
Metricable_expression = Percentage_expression
    / Duration_expression
    / Time_offset_expression
    / Datehour_expression
    / Date_expression
    / Fraction_expression
    / Points_expression
    / Hour_expression
```
