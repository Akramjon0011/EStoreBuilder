import { createContext, useContext, useState } from "react";

type Language = "en" | "uz" | "ru";

interface Translations {
  [key: string]: {
    en: string;
    uz: string;
    ru: string;
  };
}

const translations: Translations = {
  // Navigation
  "nav.search": {
    en: "Search with AI-powered search...",
    uz: "AI bilan qidirish...",
    ru: "Поиск с ИИ..."
  },
  "nav.categories": {
    en: "Categories",
    uz: "Kategoriyalar",
    ru: "Категории"
  },
  "nav.cart": {
    en: "Cart",
    uz: "Savat",
    ru: "Корзина"
  },
  "nav.wishlist": {
    en: "Wishlist",
    uz: "Sevimlilar",
    ru: "Избранное"
  },
  
  // Hero Section
  "hero.title": {
    en: "Premium Shopping Experience",
    uz: "Premium Xarid Tajribasi",
    ru: "Премиум Опыт Покупок"
  },
  "hero.subtitle": {
    en: "Discover curated collections of premium products with AI-powered recommendations and world-class service.",
    uz: "AI tavsiyalari va jahon darajasidagi xizmat bilan premium mahsulotlarning tanlangan kolleksiyalarini kashf eting.",
    ru: "Откройте для себя подобранные коллекции премиальных товаров с рекомендациями ИИ и сервисом мирового класса."
  },
  "hero.explore": {
    en: "Explore Collections",
    uz: "Kolleksiyalarni Ko'rish",
    ru: "Посмотреть Коллекции"
  },
  "hero.demo": {
    en: "Watch Demo",
    uz: "Demo Ko'rish",
    ru: "Смотреть Демо"
  },
  
  // Categories
  "category.fashion": {
    en: "Fashion",
    uz: "Moda",
    ru: "Мода"
  },
  "category.electronics": {
    en: "Electronics",
    uz: "Elektronika",
    ru: "Электроника"
  },
  "category.home": {
    en: "Home",
    uz: "Uy",
    ru: "Дом"
  },
  "category.books": {
    en: "Books",
    uz: "Kitoblar",
    ru: "Книги"
  },
  "category.sports": {
    en: "Sports",
    uz: "Sport",
    ru: "Спорт"
  },
  "category.beauty": {
    en: "Beauty",
    uz: "Go'zallik",
    ru: "Красота"
  },
  
  // Products
  "products.featured": {
    en: "Featured Products",
    uz: "Tavsiya Etilgan Mahsulotlar",
    ru: "Рекомендуемые Товары"
  },
  "products.addToCart": {
    en: "Add to Cart",
    uz: "Savatga Qo'shish",
    ru: "В Корзину"
  },
  "products.buyNow": {
    en: "Buy Now",
    uz: "Hozir Sotib Olish",
    ru: "Купить Сейчас"
  },
  
  // Common
  "common.loading": {
    en: "Loading...",
    uz: "Yuklanmoqda...",
    ru: "Загрузка..."
  },
  "common.error": {
    en: "Something went wrong",
    uz: "Xatolik yuz berdi",
    ru: "Что-то пошло не так"
  },
  "common.success": {
    en: "Success",
    uz: "Muvaffaqiyat",
    ru: "Успех"
  },
  "common.login": {
    en: "Log In",
    uz: "Kirish",
    ru: "Войти"
  },
  "common.logout": {
    en: "Log Out",
    uz: "Chiqish",
    ru: "Выйти"
  },
  
  // Cart and Wishlist
  "cart.updated": {
    en: "Cart Updated",
    uz: "Savat Yangilandi",
    ru: "Корзина Обновлена"
  },
  "cart.itemAdded": {
    en: "Item added to cart successfully",
    uz: "Mahsulot savatga muvaffaqiyatli qo'shildi",
    ru: "Товар успешно добавлен в корзину"
  },
  "cart.failedToAdd": {
    en: "Failed to add item to cart",
    uz: "Mahsulotni savatga qo'shishda xatolik",
    ru: "Не удалось добавить товар в корзину"
  },
  "wishlist.added": {
    en: "Added to wishlist",
    uz: "Sevimlilar ro'yxatiga qo'shildi",
    ru: "Добавлено в избранное"
  },
  "wishlist.failedToAdd": {
    en: "Failed to add to wishlist",
    uz: "Sevimlilar ro'yxatiga qo'shishda xatolik",
    ru: "Не удалось добавить в избранное"
  },
  
  // Checkout
  "checkout.orderPlaced": {
    en: "Order placed successfully!",
    uz: "Buyurtma muvaffaqiyatli berildi!",
    ru: "Заказ успешно размещен!"
  },
  "checkout.orderFailed": {
    en: "Failed to place order",
    uz: "Buyurtma berishda xatolik",
    ru: "Не удалось разместить заказ"
  },
  "checkout.emptyCart": {
    en: "Your cart is empty",
    uz: "Savat bo'sh",
    ru: "Ваша корзина пуста"
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  currentLang: Language;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("language");
      return (stored as Language) || "en";
    }
    return "en";
  });

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`);
      return key;
    }
    return translation[language] || translation.en || key;
  };

  const handleSetLanguage = (newLanguage: Language) => {
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, currentLang: language }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
