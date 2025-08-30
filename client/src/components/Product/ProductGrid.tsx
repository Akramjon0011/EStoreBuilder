import { useQuery } from "@tanstack/react-query";
import { ProductCard } from "./ProductCard";
import { LoadingSpinner } from "@/components/Common/LoadingSpinner";
import { ErrorMessage } from "@/components/Common/ErrorMessage";
import type { Product } from "@shared/schema";

interface ProductGridProps {
  categoryId?: string;
  search?: string;
  featured?: boolean;
  limit?: number;
}

export function ProductGrid({ categoryId, search, featured, limit = 8 }: ProductGridProps) {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ["/api/products", { categoryId, search, featured, limit }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (categoryId) params.append("categoryId", categoryId);
      if (search) params.append("search", search);
      if (featured) params.append("featured", "true");
      if (limit) params.append("limit", limit.toString());

      const response = await fetch(`/api/products?${params}`);
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      return response.json() as Promise<Product[]>;
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message="Failed to load products" />;
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-12" data-testid="text-no-products">
        <p className="text-muted-foreground">No products found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" data-testid="grid-products">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
