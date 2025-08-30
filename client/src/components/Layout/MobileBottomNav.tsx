import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Home, Package, Search, ShoppingCart, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/contexts/CartContext";

interface NavItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  badge?: number;
}

export function MobileBottomNav() {
  const [location, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const { itemCount } = useCart();

  const navItems: NavItem[] = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Search, label: "Search", href: "/products" },
    { icon: ShoppingCart, label: "Cart", href: "/cart", badge: itemCount },
    { icon: Package, label: "Orders", href: "/profile?tab=orders" },
    { icon: User, label: "Profile", href: isAuthenticated ? "/profile" : "/api/login" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return location === "/" || location === "/home";
    }
    if (href === "/products") {
      return location.startsWith("/products") || location.startsWith("/search");
    }
    if (href === "/cart") {
      return location === "/cart" || location === "/checkout";
    }
    if (href.startsWith("/profile")) {
      return location.startsWith("/profile");
    }
    return location === href;
  };

  const handleNavigation = (href: string) => {
    if (href === "/cart") {
      // For cart, we'll trigger the cart sidebar instead of navigating
      const cartButton = document.querySelector('[data-testid="button-cart"]') as HTMLButtonElement;
      if (cartButton) {
        cartButton.click();
        return;
      }
    }
    
    if (href.startsWith("/api/")) {
      window.location.href = href;
    } else {
      setLocation(href);
    }
  };

  return (
    <>
      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border lg:hidden">
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Button
                key={item.href}
                variant="ghost"
                className={`h-full rounded-none flex flex-col items-center justify-center gap-1 px-2 ${
                  active 
                    ? "text-primary bg-primary/10" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                onClick={() => handleNavigation(item.href)}
                data-testid={`mobile-nav-${item.label.toLowerCase()}`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.badge && item.badge > 0 && (
                    <span 
                      className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold"
                      data-testid={`badge-${item.label.toLowerCase()}`}
                    >
                      {item.badge > 99 ? "99+" : item.badge}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium leading-none">
                  {item.label}
                </span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Spacer for mobile bottom nav - Only on mobile */}
      <div className="h-16 lg:hidden" />
    </>
  );
}