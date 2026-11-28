# Política de seguridad

## Versiones soportadas

NeoUI está en 0.1.x. Las correcciones se aplican en `main` y en el último tag publicado; no se mantienen ramas antiguas.

## Reportar una vulnerabilidad

**No abras una issue pública.** Usa la pestaña **Security → Report a vulnerability**:

<https://github.com/alexis900/NeoUI/security/advisories/new>

Incluye la versión o commit, un ejemplo mínimo, el impacto y cualquier mitigación sugerida. Acusaremos recibo en un plazo orientativo de 72 horas y coordinaremos la divulgación después del parche.

## Alcance

Entran en el alcance los componentes React, los tokens CSS, el catálogo y cualquier patrón que pueda introducir XSS, inyección de HTML, manipulación de foco o exposición de datos en la aplicación consumidora.

Quedan fuera los problemas de integración de una aplicación concreta, la accesibilidad sin impacto de seguridad y las vulnerabilidades de dependencias sin explotación en NeoUI.

## Buenas prácticas

- No publiques tokens, cookies ni datos personales.
- Usa un entorno de prueba.
- Si el fallo afecta a NeoID, repórtalo también en <https://github.com/alexis900/NeoID/security/advisories/new>.

## Referencias

- [Controles de seguridad de NeoID](https://github.com/alexis900/NeoID/blob/main/docs/security/controls.md)
