import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { t } = useLanguage();

  const handleAddToCart = async () => {
    await addToCart(product.id);
  };

  const price = parseFloat(product.price);
  const salePrice = product.salePrice ? parseFloat(product.salePrice) : null;
  const rating = parseFloat(product.rating || "0");
  const discount = salePrice ? Math.round(((price - salePrice) / price) * 100) : 0;

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="product-card bg-card rounded-xl overflow-hidden shadow-lg group transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer" data-testid={`card-product-${product.id}`}>
        <div className="relative overflow-hidden">
          <img
            src={product.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
            data-testid={`img-product-${product.id}`}
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full"
            onClick={(e) => e.preventDefault()}
            data-testid={`button-wishlist-${product.id}`}
          >
            <Heart className="w-5 h-5 text-gray-600" />
          </Button>
          {discount > 0 && (
            <div className="absolute bottom-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold" data-testid={`text-discount-${product.id}`}>
              -{discount}%
            </div>
          )}
          {product.isFeatured && (
            <div className="absolute bottom-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
              Featured
            </div>
          )}
        </div>
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors" data-testid={`text-product-name-${product.id}`}>
              {product.name}
            </h3>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm text-muted-foreground" data-testid={`text-rating-${product.id}`}>
                {rating.toFixed(1)}
              </span>
            </div>
          </div>
          <p className="text-muted-foreground text-sm mb-4" data-testid={`text-description-${product.id}`}>
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary" data-testid={`text-price-${product.id}`}>
                ${(salePrice || price).toFixed(2)}
              </span>
              {salePrice && (
                <span className="text-lg text-muted-foreground line-through" data-testid={`text-original-price-${product.id}`}>
                  ${price.toFixed(2)}
                </span>
              )}
            </div>
            <Button
              onClick={(e) => {
                e.preventDefault();
                handleAddToCart();
              }}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 transform hover:scale-105"
              data-testid={`button-add-to-cart-${product.id}`}
            >
              {t("products.addToCart")}
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
