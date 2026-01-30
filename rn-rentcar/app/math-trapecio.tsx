import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from "react-native";

export default function MathTrapecioScreen() {
  const [dayCost, setDcost] = useState("");
  const [kilometers, setKilometers] = useState("");
  const [frequent, setIsFrequent] = useState(false);
  const [subtotal, setSubtotal] = useState(0);
  const [kmCost, setKmCost] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [total, setTotal] = useState(0);


  const money = (n: number) => n.toFixed(2);

  const handleCalculate = useMemo(() => {
    const dayCostNumber = Number(dayCost);
    const kmNumber = Number(kilometers);


    const newKmCost = kmNumber * 0.25;
    const newSubtotal = dayCostNumber + newKmCost;
    const newDiscount = frequent ? newSubtotal * 0.1 : 0;
    const newTotal = newSubtotal - newDiscount;
    setKmCost(newKmCost);
    setSubtotal(newSubtotal);
    setDiscount(newDiscount);
    setTotal(newTotal);
  },[dayCost, kilometers, frequent]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Costo total</Text>

       <View style={styles.card}>
        <Text style={styles.label}>Costo por días (monto)</Text>
        <TextInput value={dayCost} onChangeText={setDcost} keyboardType="numeric" style={styles.input} />

        <Text style={styles.label}>Kilómetros recorridos</Text>
        <TextInput value={kilometers} onChangeText={setKilometers} keyboardType="numeric" style={styles.input} />


         <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Cliente frecuente (-10%)</Text>
          <Switch value={frequent} onValueChange={setIsFrequent} />
      </View>


      </View>

      <View style={styles.card}>
        <Text style={styles.rline}>Subtotal: ${money(subtotal)}</Text>
        <Text style={styles.rline}>Km: ${money(kmCost)}</Text>
        <Text style={styles.rline}>Descuento: ${money(discount)}</Text>
        <Text style={styles.total}>Total final: ${money(total)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f6f7fb" },
  title: { fontSize: 22, fontWeight: "900" },
  subtitle: { marginTop: 4, color: "#555", fontWeight: "700" },
  card: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
    marginTop: 12,
  },
  label: { marginTop: 8, color: "#666", fontWeight: "800" },
  input: {
    marginTop: 6,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
  },
  switchRow: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switchLabel: { fontWeight: "700", color: "#444" },
  button: {
    marginTop: 12,
    backgroundColor: "#111827",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "800" },
  rline: { fontWeight: "800", marginTop: 6 },
  total: { fontWeight: "900", fontSize: 20, marginTop: 8 },
});