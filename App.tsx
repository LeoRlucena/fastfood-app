import React from "react";
import { View, ScrollView } from "react-native";
import ProductCard from "./components/ProductCard.js";

export default function App() {
  const product = {
    name: "Cheeseburger",
    description: "Pão, Carne 150g, Queijo Cheddar e Molho Especial",
    price: 19.9,
    calorias: 500,
    image:
      "https://www.shutterstock.com/image-photo/juicy-double-cheeseburger-studio-shot-600nw-2572134091.jpg",
  };

  const product2 = {
    name: "French Fries",
    description: "Batata frita crocante e dourada",
    price: 9.9,
    calorias: 300,
    image:
      "https://www.tendaatacado.com.br/dicas/wp-content/webp-express/webp-images/uploads/2022/06/como-fazer-batata-frita-topo.jpg.webp",
  };

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: "#f5f5f5" }}>
      <ProductCard product={product} />
      <ProductCard product={product2} />
    </ScrollView>
  );
}
