import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getProducts } from "../src/api/productsApi";
import type { Product } from "../src/types/product";
import ProductItem from "../src/components/ProductItem";
import PaginationBar from "../src/components/PaginationBar";


export default function ProductsScreen() {
  const [items, setItems] = useState<Array<{ id: string; author: string; download_url: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize] = React.useState(5);
  const [search, setSearch] = React.useState("");
  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://picsum.photos/v2/list?page=1&limit=12");
      if (!res.ok) {
        throw new Error("request-failed");
      }
      const data = (await res.json()) as Array<{ id: string; author: string; download_url: string }>;
      setItems(data);
    } catch (e) {
      setError("No se pudo cargar catálogo");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catálogo de vehículos (referencial)</Text>

      <Pressable style={styles.button} onPress={load}>
        <Text style={styles.buttonText}>Cargar catálogo</Text>
      </Pressable>

      {loading ? (
        <View style={{ paddingVertical: 30 }}>
          <ActivityIndicator />
        </View>
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(p) => String(p.id)}
          contentContainerStyle={{ gap: 12 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.download_url }} style={styles.image} />
              <Text style={styles.cardTitle}>{item.author}</Text>
              <Text style={styles.cardMeta}>ID: {item.id}</Text>
            </View>
          )}
          ListEmptyComponent={<Text style={styles.muted}>No hay catálogo para mostrar.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f6f7fb" },
  title: { fontSize: 22, fontWeight: "900" },
  subtitle: { marginTop: 4, color: "#555", fontWeight: "700" },
  button: {
    marginTop: 12,
    marginBottom: 12,
    backgroundColor: "#111827",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "800" },
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
    overflow: "hidden",
  },
  image: { width: "100%", height: 180 },
  cardTitle: { fontWeight: "800", fontSize: 16, paddingHorizontal: 12, paddingTop: 10 },
  cardMeta: { color: "#555", fontWeight: "700", paddingHorizontal: 12, paddingBottom: 12 },
  error: { color: "#c62828", fontWeight: "800", marginTop: 12 },
  muted: { color: "#666", fontWeight: "700", paddingVertical: 14 },
});