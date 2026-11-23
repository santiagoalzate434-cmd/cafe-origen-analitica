# Bitácora

## Diccionario de datos

| Propiedad | Tipo   | Significado |
|-----------|------  |-------------|
| id        | number | Identificador numérico único de la venta (1 a 12) |
| fecha     | number | identificador de la fecha de la venta             |
| cliente   | texto  | identificador codigo unico del cliente            |
| producto  | texto  | detalle del producto vendido                      |
| ciudad    | texto  | ciudad de la venta                                |
| cantidad  | number | detalle de la cantidad de la venta                |
| precio    | number | valor unitario del producto                       |

en los datos, a las ciudades se les borró la tilde, ya que .trim() y .toLowerCase() normaliza espacios y mayusculas, pero no tildes