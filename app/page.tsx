"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Products from "@/components/Products";
import Stores from "@/components/Stores";
import Broker from "@/components/Broker";
import Footer from "@/components/Footer";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("الكل");

  return (
    <main dir="rtl" className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      <Categories onSelectCategory={setSelectedCategory} />

      <Products
        selectedCategory={selectedCategory}
        onClearCategory={() => setSelectedCategory("الكل")}
      />

      <Stores />
      <Broker />
      <Footer />
    </main>
  );
}
