# Zenly - Gestor de Gastos Personales

Aplicación web para gestionar tus ingresos y gastos personales de forma visual e intuitiva, con soporte para entradas fijas mensuales recurrentes.

## Características

- **Dashboard interactivo** con balance mensual, gráficos de barras e ingresos vs gastos y gráfico de tarta por categoría
- **Gestión de transacciones** — añadir, editar y eliminar ingresos y gastos
- **Gastos/Ingresos fijos** — se aplican automáticamente en todos los meses desde su creación. Al eliminar un fijo, se materializan como transacciones normales en los meses anteriores
- **Categorías personalizables** con colores
- **Filtro por mes** — navega entre meses y años
- **Tema claro/oscuro** con transiciones suaves
- **Responsive** — diseño adaptado a móvil y escritorio
- **Persistencia con Supabase** — todos los datos se guardan en la nube

## Tech Stack

| Tecnología         | Uso                               |
| ------------------ | --------------------------------- |
| **React 19**       | UI y componentes                  |
| **Vite 7**         | Bundler y dev server              |
| **Tailwind CSS 4** | Estilos utility-first             |
| **Recharts**       | Gráficos interactivos             |
| **Supabase**       | Backend-as-a-Service (PostgreSQL) |

## Base de Datos (Supabase)

```
anos          (id_ano, ano)
meses         (id_mes, mes)
categorias    (id_categoria, categoria, color)
tipo_movimiento (id_tipo, tipo)
usuarios      (id_usuario, usuario, contrasena)
productos     (id_producto, id_categoria, id_mes, precio, id_tipo, id_usuario, id_ano, es_fijo)
```

- `es_fijo = true` → entrada recurrente que aparece en cada mes desde su creación
- `es_fijo = false` → transacción puntual de un mes concreto

## Instalación local

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/zenly.git
cd zenly/Zenly

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Edita .env con tus credenciales de Supabase

# Arrancar en desarrollo
npm run dev
```

## Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto (o configúralas en Vercel):

| Variable                 | Descripción                             |
| ------------------------ | --------------------------------------- |
| `VITE_SUPABASE_URL`      | URL de tu proyecto Supabase             |
| `VITE_SUPABASE_ANON_KEY` | Clave anónima (anon/public) de Supabase |

## Despliegue en Vercel

1. Sube el repositorio a GitHub
2. Importa el proyecto en [vercel.com](https://vercel.com)
3. Configura el **Root Directory** como `Zenly`
4. En **Settings → Environment Variables** añade:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Build command: `npm run build`
6. Output directory: `dist`
7. Deploy

## Scripts disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run preview  # Preview del build
npm run lint     # Linter con ESLint
```

## Estructura del proyecto

```
src/
├── components/
│   ├── Charts/          # Gráficos (IncomeExpense, ExpenseByCategory)
│   ├── Dashboard/       # Dashboard principal y filtro de mes
│   ├── FixedEntries/    # Gestión de fijos recurrentes
│   ├── Header/          # Cabecera con logo, tema y logout
│   ├── Login/           # Pantalla de login
│   ├── Modals/          # Modales (Ingreso, Gasto, Categoría, Editar)
│   ├── Table/           # Tabla de movimientos
│   └── UI/              # Componentes reutilizables (Modal)
├── context/
│   ├── AppContext.jsx    # Estado global (transacciones, fijos, categorías)
│   └── ThemeContext.jsx  # Tema claro/oscuro
├── data/
│   └── defaultData.js   # Datos de ejemplo
├── lib/
│   └── supabase.js      # Cliente de Supabase
└── main.jsx             # Entry point
```
