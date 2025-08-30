import { X, Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { LoadingSpinner } from "@/components/Common/LoadingSpinner";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { items, total, isLoading, updateQuantity, removeFromCart, clearCart } = useCart();
  const { t } = useLanguage();

  const handleQuantityChange = async (id: string, currentQuantity: number, change: number) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      await updateQuantity(id, newQuantity);
    }
  };

  const handleCheckout = () => {
    // TODO: Implement checkout flow
    console.log("Proceeding to checkout with items:", items);
  };

  return (
    <div className={`fixed inset-y-0 right-0 z-50 w-96 bg-card border-l border-border transform transition-transform duration-300 ${
      isOpen ? 'translate-x-0' : 'translate-x-full'
    }`}>
      <div className="h-full flex flex-col">
        {/* Cart Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold" data-testid="text-cart-title">{t("nav.cart")}</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-muted rounded-lg"
              data-testid="button-close-cart"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <div className="flex items-center justify-center h-32">
              <LoadingSpinner />
            </div>
          ) : items.length === 0 ? (
            <div className="text-center text-muted-foreground py-8" data-testid="text-empty-cart">
              Your cart is empty
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 p-4 bg-muted rounded-lg" data-testid={`cart-item-${item.id}`}>
                  <img
                    src={item.product.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-lg"
                    data-testid={`img-product-${item.id}`}
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm" data-testid={`text-product-name-${item.id}`}>
                      {item.product.name}
                    </h4>
                    <p className="text-muted-foreground text-sm" data-testid={`text-product-price-${item.id}`}>
                      ${parseFloat(item.product.salePrice || item.product.price).toFixed(2)}
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                        className="w-6 h-6 p-0"
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="text-sm" data-testid={`text-quantity-${item.id}`}>
                        {item.quantity}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                        className="w-6 h-6 p-0"
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.id)}
                    className="text-muted-foreground hover:text-destructive"
                    data-testid={`button-remove-${item.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-border space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">Total:</span>
              <span className="text-2xl font-bold text-primary" data-testid="text-cart-total">
                ${total.toFixed(2)}
              </span>
            </div>
            <Button
              onClick={() => window.location.href = "/checkout"}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-checkout"
            >
              Proceed to Checkout
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              className="w-full"
              data-testid="button-continue-shopping"
            >
              Continue Shopping
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
