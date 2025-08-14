# FinTrust - Aplicación de Banca Digital

## Características

- **Formulario de Login**: Código de cliente, usuario y contraseña
- **Validaciones**: El botón se habilita solo cuando todos los campos están completos
- **Diseño Responsivo**: Interfaz moderna con Tailwind CSS

## Tecnologías

- Next.js 15 con TypeScript
- Tailwind CSS
- Jest para testing

## Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

## Pruebas

Se implementaron 7 pruebas unitarias que verifican:
- Renderizado correcto de todos los campos
- Botón deshabilitado al inicio
- Validación progresiva de campos
- Funcionalidad del botón cuando todos los campos están llenos

```bash
# Ejecutar pruebas
npm test
```

## Scripts

```bash
npm run dev    # Servidor de desarrollo
npm test       # Ejecutar pruebas
npm run build  # Construir para producción
```
