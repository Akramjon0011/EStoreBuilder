import { Button } from "@/components/ui/button";
import { CategoryNav } from "@/components/Category/CategoryNav";
import { ProductGrid } from "@/components/Product/ProductGrid";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Landing() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted to-accent py-20 animate-fade-in">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight" data-testid="text-hero-title">
                  {t("hero.title").split(" ").slice(0, 2).join(" ")}
                  <span className="text-primary"> {t("hero.title").split(" ").slice(2).join(" ")}</span>
                </h1>
                <p className="text-xl text-muted-foreground" data-testid="text-hero-subtitle">
                  {t("hero.subtitle")}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 transform hover:scale-105"
                  data-testid="button-explore-collections"
                >
                  {t("hero.explore")}
                </Button>
                <Button 
                  variant="outline"
                  className="px-8 py-4 border-border hover:bg-muted transition-all duration-200"
                  data-testid="button-watch-demo"
                >
                  {t("hero.demo")}
                </Button>
              </div>

              {/* Feature Highlights */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">Free</div>
                  <div className="text-sm text-muted-foreground">Shipping</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">30Day</div>
                  <div className="text-sm text-muted-foreground">Returns</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Modern shopping experience with premium products"
                className="rounded-3xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
                data-testid="img-hero"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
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
            <h2 className="text-3xl font-bold" data-testid="text-featured-products">
              {t("products.featured")}
            </h2>
          </div>
          <ProductGrid featured={true} limit={8} />
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-16 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Seasonal Sale Banner */}
            <div className="relative bg-card rounded-2xl overflow-hidden group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                alt="Summer sale fashion collection"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-center">
                <h3 className="text-3xl font-bold text-white mb-2">Summer Sale</h3>
                <p className="text-white/90 mb-4">Up to 50% off on selected items</p>
                <Button className="w-fit bg-primary text-primary-foreground hover:bg-primary/90">
                  Shop Now
                </Button>
              </div>
            </div>

            {/* New Arrivals Banner */}
            <div className="relative bg-card rounded-2xl overflow-hidden group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                alt="New tech arrivals collection"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-black/70 to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-center items-end text-right">
                <h3 className="text-3xl font-bold text-white mb-2">New Arrivals</h3>
                <p className="text-white/90 mb-4">Latest tech gadgets and accessories</p>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Explore
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-8">Get the latest updates on new products, exclusive offers, and more.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
                data-testid="input-newsletter-email"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-subscribe">
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
