// Static sample data – replace with SQLite queries later.
export const categories = [
  { id: 'c1', name: 'Grocery', count: 4 },
  { id: 'c2', name: 'Stationery', count: 3 },
  { id: 'c3', name: 'Beverages', count: 2 },
  { id: 'c4', name: 'Household', count: 1 },
];

export const products = [
  { id: 'p1', name: 'Basmati Rice 5kg', category: 'Grocery', price: 1450, qty: 24, min: 10 },
  { id: 'p2', name: 'Cooking Oil 1L', category: 'Grocery', price: 520, qty: 6, min: 10 },
  { id: 'p3', name: 'Sugar 1kg', category: 'Grocery', price: 165, qty: 3, min: 8 },
  { id: 'p4', name: 'Tea Pack 190g', category: 'Grocery', price: 380, qty: 18, min: 6 },
  { id: 'p5', name: 'Notebook 200 pages', category: 'Stationery', price: 180, qty: 40, min: 15 },
  { id: 'p6', name: 'Ball Pen (Blue)', category: 'Stationery', price: 30, qty: 9, min: 20 },
  { id: 'p7', name: 'Marker Set', category: 'Stationery', price: 250, qty: 12, min: 5 },
  { id: 'p8', name: 'Cola 1.5L', category: 'Beverages', price: 190, qty: 30, min: 12 },
  { id: 'p9', name: 'Mineral Water 1.5L', category: 'Beverages', price: 90, qty: 48, min: 20 },
  { id: 'p10', name: 'Dish Soap 500ml', category: 'Household', price: 240, qty: 15, min: 6 },
];

export const sales = [
  { id: 's1', product: 'Cola 1.5L', qty: 3, total: 570, time: 'Today, 4:20 PM' },
  { id: 's2', product: 'Sugar 1kg', qty: 2, total: 330, time: 'Today, 1:05 PM' },
  { id: 's3', product: 'Notebook 200 pages', qty: 5, total: 900, time: 'Today, 11:40 AM' },
  { id: 's4', product: 'Basmati Rice 5kg', qty: 1, total: 1450, time: 'Yesterday, 6:15 PM' },
  { id: 's5', product: 'Tea Pack 190g', qty: 2, total: 760, time: 'Yesterday, 2:30 PM' },
];

export const isLow = (p) => p.qty <= p.min;
export const rs = (n) => 'Rs ' + n.toLocaleString('en-PK');
