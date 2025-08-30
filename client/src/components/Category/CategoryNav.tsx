import { useQuery } from "@tanstack/react-query";
import { User, Monitor, Home, Book, Trophy, Sparkles } from "lucide-react";
import { LoadingSpinner } from "@/components/Common/LoadingSpinner";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Category } from "@shared/schema";

const categoryIcons = {
  fashion: User,
  electronics: Monitor,
  home: Home,
  books: Book,
  sports: Trophy,
  beauty: Sparkles,
};

export function CategoryNav() {
  const { t } = useLanguage();
  
  const { data: categories, isLoading } = useQuery({
    queryKey: ["/api/categories"],
    queryFn: async () => {
      const response = await fetch("/api/categories");
      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }
      return response.json() as Promise<Category[]>;
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  // Fallback categories if database is empty
  const fallbackCategories = [
    { id: "1", name: t("category.fashion"), slug: "fashion", imageUrl: null },
    { id: "2", name: t("category.electronics"), slug: "electronics", imageUrl: null },
    { id: "3", name: t("category.home"), slug: "home", imageUrl: null },
    { id: "4", name: t("category.books"), slug: "books", imageUrl: null },
    { id: "5", name: t("category.sports"), slug: "sports", imageUrl: null },
    { id: "6", name: t("category.beauty"), slug: "beauty", imageUrl: null },
  ];

  const displayCategories = categories && categories.length > 0 ? categories : fallbackCategories;

  return (
    <section className="py-12 bg-muted/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {displayCategories.map((category) => {
            const IconComponent = categoryIcons[category.slug as keyof typeof categoryIcons] || User;
            
            return (
              <div
                key={category.id}
                className="group cursor-pointer"
                data-testid={`category-${category.slug}`}
              >
                <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 group-hover:bg-accent">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground group-hover:text-accent-foreground">
                    {category.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
