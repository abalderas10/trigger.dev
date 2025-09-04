# Trigger.dev Project

Este es un proyecto de Trigger.dev configurado para ejecutar tareas automatizadas.

## Configuración

### Variables de Entorno

Crea un archivo `.env` con las siguientes variables:

```env
TRIGGER_PROJECT_ID=proj_uzwsfkgqtbsxjlgtvotg
TRIGGER_API_URL=https://api.trigger.dev
```

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Estructura del Proyecto

- `src/trigger/` - Contiene las tareas de Trigger.dev
- `trigger.config.ts` - Configuración del proyecto Trigger.dev
- `tsconfig.json` - Configuración de TypeScript

## Despliegue

Este proyecto está configurado para desplegarse en Vercel con las variables de entorno necesarias.

## Documentación

Para más información sobre Trigger.dev, visita: https://trigger.dev/docs