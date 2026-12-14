# Retos de maquetación CSS

Tres páginas de prueba con dos errores cada una. Todos se corrigen cambiando una propiedad que ya aparece en el inspector.

**Cómo se juega**

1. Elige el reto en el selector de la esquina superior izquierda del visor.
2. Busca en el visor 3D la caja que no está donde debería.
3. Selecciónala, cambia el valor de la propiedad en el inspector y pulsa Enter.
4. Si algo sale mal, pulsa **Restablecer todo**.

## Enunciados

### Reto 1 · Ancho y alto

| # | Qué se ve en el visor | Pista |
|---|---|---|
| 1.1 | Una de las tarjetas es enorme y se sale por la derecha de la página. | Mira su `width`. |
| 1.2 | Los textos del banner se salen por debajo de su caja. | Mira la `height` del banner. |

### Reto 2 · Margin y padding

| # | Qué se ve en el visor | Pista |
|---|---|---|
| 2.1 | El título está pegado a la derecha en lugar de a la izquierda. | Mira su `margin`. |
| 2.2 | El texto del artículo es una columna muy estrecha que se sale por abajo. | Mira el `padding` del artículo. |

### Reto 3 · Display y position

| # | Qué se ve en el visor | Pista |
|---|---|---|
| 3.1 | El menú no aparece en el visor, pero sí en el árbol de elementos. | Mira su `display`. |
| 3.2 | El logo está flotando en mitad de la página, lejos de la cabecera. | Mira su `position`. |

## Soluciones

<details>
<summary>Reto 1</summary>

| # | Elemento | Propiedad | Valor | Por qué |
|---|---|---|---|---|
| 1.1 | `article.card` (la segunda) | `width` | `300px` | Medía 2000 px, más que la página entera. |
| 1.2 | `section.banner` | `height` | `auto` | Con una altura fija de 40 px, el contenido que no cabe se sale de la caja. Con `auto`, la caja crece con su contenido. |

</details>

<details>
<summary>Reto 2</summary>

| # | Elemento | Propiedad | Valor | Por qué |
|---|---|---|---|---|
| 2.1 | `h1.title` | `margin` | `0px 0px 24px 0px` | Tenía 900 px de margen a la izquierda, que lo empujaba hacia la derecha. |
| 2.2 | `article.article` | `padding` | `24px` | Tenía 600 px de padding a la izquierda, así que al texto solo le quedaban 76 px de ancho. |

</details>

<details>
<summary>Reto 3</summary>

| # | Elemento | Propiedad | Valor | Por qué |
|---|---|---|---|---|
| 3.1 | `nav.menu` | `display` | `flex` | Con `display: none` el elemento existe en el DOM, pero no ocupa espacio ni se dibuja. |
| 3.2 | `div.logo` | `position` | `static` | Con `position: absolute` el logo sale del flujo y se coloca en las coordenadas de `top` y `left`. Con `static` vuelve a su sitio en la cabecera. |

</details>