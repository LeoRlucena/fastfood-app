import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

export default function ProductCard({ product }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
        borderRadius: 8,
        backgroundColor: "#fff",
        marginBottom: 10,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      }}
    >
      <View style={{ flex: 2, paddingRight: 12 }}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          {product.name}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: "#555",
            marginVertical: 4,
          }}
        >
          {product.description}
        </Text>
        {product.calorias !== undefined && (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Text
              style={{
                fontSize: 15,
                color: "#e67e22",
                fontWeight: "500",
              }}
            >
              {product.calorias} kcal
            </Text>
            <Text style={{ fontSize: 16, marginRight: 4 }}>🔥</Text>
          </View>
        )}
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "#e53935",
            marginBottom: 8,
          }}
        >
          R$ {product.price.toFixed(2)}
        </Text>
        <TouchableOpacity
          style={{
            paddingVertical: 12,
            paddingHorizontal: 12,
            backgroundColor: "#e53935",
            borderRadius: 24,
            alignSelf: "flex-start",
            shadowColor: "#e53935",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 4,
            elevation: 4,
            borderWidth: 2,
            borderColor: "#fff",
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontWeight: "bold",
              fontSize: 16,
              letterSpacing: 1,
              textShadowColor: "#000",
              textShadowOffset: { width: 1, height: 1 },
              textShadowRadius: 2,
            }}
          >
            + Adicionar
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ flex: 1, alignItems: "flex-end" }}>
        <View
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 8, height: 8 },
            shadowOpacity: 0.28,
            shadowRadius: 10,
            elevation: 12,
            backgroundColor: "#fff",
            borderRadius: 8,
            padding: 2,
          }}
        >
          <Image
            source={{ uri: product.image }}
            style={{
              width: 90,
              height: 90,
              borderRadius: 8,
            }}
          />
        </View>
      </View>
    </View>
  );
}
