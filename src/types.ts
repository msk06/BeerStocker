export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  packSize: string;
  unitSize: number;
  unitsPerPack: number;
  pricePerPack: number;
  targetStockWeeks: number;
  updatedAt: string;
}

export interface InventoryRecord {
  id: string;
  productId: string;
  date: string;
  onHand: number;
  weeklySales: number;
  projectedOrder: number;
  userId: string;
}

export interface OrderProjection {
  productId: string;
  productName: string;
  brand: string;
  onHand: number;
  weeklySales: number;
  suggestedOrder: number;
  targetStock: number;
}
