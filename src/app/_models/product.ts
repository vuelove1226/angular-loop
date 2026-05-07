export interface Product {
  id: number;
  title: string;
  description?: string;
}
export interface ProductResponse {
  data: Product[];
  page: number;
  limit: number;
  total: number;
}
