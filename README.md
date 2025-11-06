

# Examen final cursada Prog3 2025

## Endpoints generales


- GET / POST
https://maimo-prog3-2025-examen-cursada-bac.vercel.app/leads

Modelo:

```
name: { type: String, required: true }
email: { type: String, required: true }
message: { type: String, required: true }
owner: { type: String, required: true }
image: { type: String }
```

El campo image se carga solo de la libreria Faker, no hace falta mandarlo en el Add Lead



- GET
https://maimo-prog3-2025-examen-cursada-bac.vercel.app/prices

Modelo:

```
title:{ type: String }
description:{ type: Array }
buttonText:{ type: String }
buttonVariant:{ type: String }
```

## Basado en las imagenes de public/demo

Ejercicio 1: Renderizar la lista de precios. 2(puntos)
Grilla en 3 columnas con los precios en /prices

Ejercicio 2: Renderizar la lista Leads. 3(puntos)
Listado de leads en /leads/list

Ejercicio 3: Agregar un nuevo lead. 3(puntos)
El formulario de /leads/add debe agregar al menos un nuevo lead con el nombre del alumno como owner.

Ejercicio 4: Estética general. 2 (puntos)
Estilos CSS, buena calidad de código


Consideraciones generales:
- Se deben seguir los lineaminetos 


## Duración del examen 3 hrs
