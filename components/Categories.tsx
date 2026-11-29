"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

const categories = [
  {
    name: "الملابس",
    icon: "👕",
    nameKey: "category.clothing",
    descriptionKey: "category.clothingDescription",
  },
  {
    name: "الحقائب",
    icon: "🎒",
    nameKey: "category.bags",
    descriptionKey: "category.bagsDescription",
  },
  {
    name: "الأحذية",
    icon: "👟",
    nameKey: "category.shoes",
    descriptionKey: "category.shoesDescription",
  },
  {
    name: "الإكسسوارات",
    icon: "⌚",
    nameKey: "category.accessories",
    descriptionKey: "category.accessoriesDescription",
  },
  {
    name: "المنزل",
    icon: "🏠",
    nameKey: "category.home",
    descriptionKey: "category.homeDescription",
  },
  {
    name: "الإلكترونيات",
    icon: "📱",
    nameKey: "category.electronics",
    descriptionKey: "category.electronicsDescription",
  },
  {
    name: "العناية والتجميل",
    icon: "🧴",
    nameKey: "category.beauty",
    descriptionKey: "category.beautyDescription",
  },
  {
    name: "منتجات متنوعة",
    icon: "📦",
    nameKey: "category.other",
    descriptionKey: "category.otherDescription",
  },
] as const;

type CategoriesProps = {
  onSelectCategory: (category: string) => void;
};

export default function Categories({ onSelectCategory }: CategoriesProps) {
  const { direction, t } = useLanguage();

  return (
    <section
      id="categories"
      dir={direction}
      className="section-padding bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-5">
        <div className="section-heading">
          <div>
            <span className="section-label">
              {t("categories.sectionLabel")}
            </span>

            <h2 className="section-title">{t("categories.title")}</h2>

            <p className="section-description">{t("categories.description")}</p>
          </div>

          <a
            href="#products"
            onClick={() => onSelectCategory("الكل")}
            className="text-orange-600 font-semibold"
          >
            {t("categories.allProducts")}
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map((category) => (
            <a
              key={category.name}
              href="#products"
              onClick={() => onSelectCategory(category.name)}
              className="group bg-white rounded-2xl border border-slate-100 p-6 hover:border-orange-200 hover:shadow-lg transition duration-300"
            >
              <div className="w-16 h-16 bg-slate-100 group-hover:bg-orange-50 rounded-2xl flex items-center justify-center text-3xl transition">
                {category.icon}
              </div>

              <h3 className="font-bold text-lg mt-5">{t(category.nameKey)}</h3>

              <p className="text-slate-500 text-sm mt-2">
                {t(category.descriptionKey)}
              </p>

              <div className="text-orange-500 mt-5 text-sm">
                {t("categories.browseProducts")}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
