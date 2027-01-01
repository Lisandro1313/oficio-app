# 🛠️ Oficio

Prototipo de una red social de oficios para La Plata: encontrar albañiles, electricistas, plomeros, gasistas y pintores a partir de sus trabajos.

![Inicio, mapa y perfil (datos de ejemplo)](docs/capturas.png)

> Es una maqueta: las personas, los trabajos y las reseñas son inventados. No tiene servidor, pagos ni cuentas reales.

## Qué se puede probar

- **Inicio:** trabajos publicados, con filtro por oficio.
- **Mapa:** profesionales de la zona, sobre un mapa ilustrado.
- **Buscar:** se escribe el problema («pérdida de agua urgente») y detecta el oficio.
- **Perfil:** trabajos, reseñas, matrícula, recomendaciones y disponibilidad.
- **Guardados:** quedan en el navegador.

Se recorre todo sin registrarse.

## Tecnologías

Next.js 15, React, TypeScript y Tailwind CSS 4.

## Cómo correrla

```bash
npm install
npm run dev
```

Abrí http://localhost:3000.

## Estructura

```
src/
├── app/          una carpeta por pantalla
├── components/   tarjetas, navegación e íconos
└── lib/data.ts   los datos de ejemplo
```
