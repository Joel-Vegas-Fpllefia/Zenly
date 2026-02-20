// Usuarios hardcodeados para login
export const USERS = [
  { username: "admin", password: "admin", name: "Administrador" },
  { username: "edgar", password: "1234", name: "Edgar" },
  { username: "arnau", password: "1234", name: "Arnau" },
];

// Categorías por defecto
export const DEFAULT_CATEGORIES = [
  { id: "cat-1", name: "Alimentación", color: "#ef4444" },
  { id: "cat-2", name: "Transporte", color: "#f97316" },
  { id: "cat-3", name: "Ocio", color: "#8b5cf6" },
  { id: "cat-4", name: "Hogar", color: "#3b82f6" },
  { id: "cat-5", name: "Salud", color: "#10b981" },
  { id: "cat-6", name: "Nómina", color: "#22c55e" },
  { id: "cat-7", name: "Otros", color: "#6b7280" },
];

export const SAMPLE_FIXED_ENTRIES = [
  {
    id: "fix-1",
    type: "ingreso",
    amount: 1800,
    concept: "Nómina",
    categoryId: "cat-6",
  },
  {
    id: "fix-2",
    type: "gasto",
    amount: 650,
    concept: "Alquiler",
    categoryId: "cat-4",
  },
  {
    id: "fix-3",
    type: "gasto",
    amount: 50,
    concept: "Internet + Móvil",
    categoryId: "cat-4",
  },
];

// Transacciones de ejemplo para el mes actual (hardcodeadas)
const now = new Date();
const currentMonth = now.getMonth();
const currentYear = now.getFullYear();

const makeDate = (day) => new Date(currentYear, currentMonth, day).toISOString();

export const SAMPLE_TRANSACTIONS = [
  {
    id: "tx-1",
    type: "ingreso",
    amount: 1800,
    concept: "Nómina mensual",
    categoryId: "cat-6",
    date: makeDate(1),
    fromFixed: true,
  },
  {
    id: "tx-2",
    type: "ingreso",
    amount: 250,
    concept: "Freelance diseño web",
    categoryId: "cat-7",
    date: makeDate(5),
    fromFixed: false,
  },
  {
    id: "tx-3",
    type: "ingreso",
    amount: 120,
    concept: "Venta segunda mano",
    categoryId: "cat-7",
    date: makeDate(12),
    fromFixed: false,
  },
  {
    id: "tx-4",
    type: "gasto",
    amount: 650,
    concept: "Alquiler",
    categoryId: "cat-4",
    date: makeDate(1),
    fromFixed: true,
  },
  {
    id: "tx-5",
    type: "gasto",
    amount: 50,
    concept: "Internet + Móvil",
    categoryId: "cat-4",
    date: makeDate(1),
    fromFixed: true,
  },
  {
    id: "tx-6",
    type: "gasto",
    amount: 185.30,
    concept: "Compra semanal Mercadona",
    categoryId: "cat-1",
    date: makeDate(3),
    fromFixed: false,
  },
  {
    id: "tx-7",
    type: "gasto",
    amount: 42.50,
    concept: "Gasolina",
    categoryId: "cat-2",
    date: makeDate(4),
    fromFixed: false,
  },
  {
    id: "tx-8",
    type: "gasto",
    amount: 65,
    concept: "Cena restaurante",
    categoryId: "cat-3",
    date: makeDate(7),
    fromFixed: false,
  },
  {
    id: "tx-9",
    type: "gasto",
    amount: 29.99,
    concept: "Netflix + Spotify",
    categoryId: "cat-3",
    date: makeDate(8),
    fromFixed: false,
  },
  {
    id: "tx-10",
    type: "gasto",
    amount: 35,
    concept: "Farmacia",
    categoryId: "cat-5",
    date: makeDate(10),
    fromFixed: false,
  },
  {
    id: "tx-11",
    type: "gasto",
    amount: 92.40,
    concept: "Compra semanal Lidl",
    categoryId: "cat-1",
    date: makeDate(10),
    fromFixed: false,
  },
  {
    id: "tx-12",
    type: "gasto",
    amount: 38,
    concept: "Gasolina",
    categoryId: "cat-2",
    date: makeDate(14),
    fromFixed: false,
  },
  {
    id: "tx-13",
    type: "gasto",
    amount: 22,
    concept: "Cine + palomitas",
    categoryId: "cat-3",
    date: makeDate(15),
    fromFixed: false,
  },
  {
    id: "tx-14",
    type: "gasto",
    amount: 78.60,
    concept: "Compra semanal",
    categoryId: "cat-1",
    date: makeDate(17),
    fromFixed: false,
  },
  {
    id: "tx-15",
    type: "gasto",
    amount: 15.90,
    concept: "Parking centro",
    categoryId: "cat-2",
    date: makeDate(18),
    fromFixed: false,
  },
];
