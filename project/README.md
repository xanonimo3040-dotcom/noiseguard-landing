# NoiseGuard — Noise Monitoring SaaS

Landing Page del proyecto **Noise Monitoring SaaS**, desarrollada como parte del curso *1ASI0385 - IHC y Tecnologías Móviles* (Universidad Peruana de Ciencias Aplicadas).

NoiseGuard es una plataforma SaaS orientada al monitoreo inteligente de la contaminación sonora en entornos urbanos. Mediante sensores IoT, mapas de ruido en tiempo real, alertas automáticas y reportes históricos, ayuda a municipalidades y organizaciones a medir, analizar y gestionar el ruido ambiental con evidencia para sustentar sus decisiones.

## Autores

| Nombre completo | Código | Carrera |
| --- | --- | --- |
| Casquero Temple, Julio Cesar | U202213919 | Ingeniería de Sistemas |
| Flores Chávez, Fabricio | U202212327 | Ingeniería de Software |
| Hoyos Hernández, Sergio Leonardo | U202112590 | Ingeniería de Software |
| Trigoso Garrido, Cristian Joseph | U202318865 | Ingeniería de Software |
| Yaro Cerrón, Erick Yober | U20241E293 | Ingeniería de Sistemas de Información |

**Docente:** Salazar Ruiz, Kevin Edgar

## Segmentos objetivo

- **Municipalidades y gobiernos locales** — necesitan medir y fiscalizar el ruido en vías, obras públicas y zonas comerciales o residenciales, con datos en tiempo real que respalden la gestión normativa y el desarrollo urbano.
- **Administradores de campus, condominios y empresas** — buscan monitorear y reducir el ruido en espacios privados o semipúblicos (universidades, parques industriales, urbanizaciones), identificando focos críticos y mejorando el bienestar de residentes, trabajadores o estudiantes.

## Principales características de la solución

- **Mapa de ruido en tiempo real**: visualización geoespacial de los niveles de ruido captados por sensores IoT.
- **Alertas inteligentes**: notificaciones automáticas cuando el ruido supera los umbrales definidos para una zona.
- **Reportes y análisis histórico**: comparativos por zona, fecha y hora para sustentar acciones de fiscalización o planificación.
- **Dashboard visual e intuitivo**: pensado para usuarios institucionales sin necesidad de capacitación técnica especializada.
- **Diseño 100% responsive**: adaptado a escritorio, tablet y móvil.

## Stack y herramientas

- **Frontend**: HTML5, CSS3 y JavaScript (sin frameworks de CSS).
- **Tipografía**: [Google Fonts](https://fonts.google.com) — Poppins (display) y Roboto (texto).
- **Iconografía**: [Font Awesome](https://fontawesome.com).
- **Diseño**: Figma (wireframes, mockups y prototipos).
- **Entorno de desarrollo**: JetBrains WebStorm.
- **Control de versiones**: Git + GitHub, bajo el flujo de trabajo GitFlow (`main`, `develop`, `feature/*`).

## Estructura del proyecto

```
public/
├── index.html
├── favicon.ico
└── assets/
    ├── styles/
    │   └── styles.css
    ├── scripts/
    │   └── main.js
    └── images/
README.md
```

## Cómo visualizarlo

Clona el repositorio y abre `public/index.html` en tu navegador, o sírvelo con cualquier servidor estático (por ejemplo, la extensión *Live Server* de WebStorm/VS Code).

## Estado del proyecto

Este repositorio contiene el **avance de implementación** de la Landing Page (Capítulo V del informe del curso). El desarrollo de la plataforma completa (dashboard, aplicación móvil y backend) corresponde a etapas posteriores del proyecto.
