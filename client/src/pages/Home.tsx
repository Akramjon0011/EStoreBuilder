import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { CategoryNav } from "@/components/Category/CategoryNav";
import { ProductGrid } from "@/components/Product/ProductGrid";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();
  const { t } = useLanguage();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen">
      {/* Welcome Section */}
      <section className="py-16 bg-gradient-to-br from-background via-muted to-accent">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-welcome">
              Welcome back, {(user as any)?.firstName || "there"}!
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover new arrivals, check your orders, and continue your premium shopping journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-new-arrivals">
                View New Arrivals
              </Button>
              <Button variant="outline" className="border-border hover:bg-muted" data-testid="button-orders">
                My Orders
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300">
              <h3 className="text-lg font-semibold mb-2">Recent Orders</h3>
              <p className="text-muted-foreground text-sm mb-4">Track your recent purchases and delivery status</p>
              <Button variant="outline" size="sm">View Orders</Button>
            </div>
            
            <div className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300">
              <h3 className="text-lg font-semibold mb-2">Wishlist</h3>
              <p className="text-muted-foreground text-sm mb-4">Items you've saved for later</p>
              <Button variant="outline" size="sm">View Wishlist</Button>
            </div>
            
            <div className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300">
              <h3 className="text-lg font-semibold mb-2">Recommendations</h3>
              <p className="text-muted-foreground text-sm mb-4">AI-powered product suggestions just for you</p>
              <Button variant="outline" size="sm">See Recommendations</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <CategoryNav />

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">{t("products.featured")}</h2>
            <Button variant="outline">View All</Button>
          </div>
          <ProductGrid featured={true} limit={8} />
        </div>
      </section>

      {/* Personal Recommendations */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Recommended for You</h2>
            <Button variant="outline">View All</Button>
          </div>
          <ProductGrid limit={4} />
        </div>
      </section>
    </div>
  );
}
