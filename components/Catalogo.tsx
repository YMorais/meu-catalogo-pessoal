import React from "react";
import { StyleSheet, Text, View, Image, ScrollView, Pressable, Dimensions } from "react-native";
import catalogo from "../catalogo.json";

type CatalogoItem = {
  id: number;
  titulo: string;
  subtitulo: string;
  ano: number;
  poster: string;
};

const { width } = Dimensions.get("window");
const cardWidth = width * 0.28; // 3 colunas com espaçamento
const cardHeight = cardWidth * 1.5;

export default function Catalogo() {
  return (
    <View style={styles.container}>
      <Text style={styles.tituloPrincipal}>🎬 Catálogo de Filmes</Text>

      <ScrollView contentContainerStyle={styles.grid}>
        {catalogo.map((item: CatalogoItem) => (
          <Pressable key={item.id} style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
            <Image source={{ uri: item.poster }} style={styles.poster} />
            <View style={styles.overlay}>
              <Text style={styles.cardTitulo} numberOfLines={2}>
                {item.titulo}
              </Text>
              <Text style={styles.cardAno}>{item.ano}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: "#0f0f0f",
  },
  tituloPrincipal: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center", // centralizado
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center", // centraliza a grade
    paddingHorizontal: 10,
    gap: 16,
  },
  card: {
    width: cardWidth,
    height: cardHeight,
    margin: 8,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#1a1a1a",
    shadowColor: "#000",
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 8,
  },
  cardPressed: {
    transform: [{ scale: 0.97 }],
  },
  poster: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    paddingVertical: 6,
    paddingHorizontal: 8,
    backgroundColor: "rgba(0,0,0,0.65)",
  },
  cardTitulo: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#fff",
  },
  cardAno: {
    fontSize: 12,
    color: "#ccc",
  },
});
