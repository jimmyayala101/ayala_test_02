import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function MathTotalScreen() {
  const [vehicleType, setVehicleType] = useState("economico");
  const [days, setDays] = useState("");
  const [hasInsurance, setHasInsurance] = useState(false);
  const [subtotal, setSubtotal] = useState(0);
  const [insurance, setInsurance] = useState(0);
  const [total, setTotal] = useState(0);

  const rateByType: Record<string, number> = {
    economico: 30,
    suv: 50,
    camioneta: 70,
  };

  const money = (n: number) => n.toFixed(2);

  const handleCalculate = useMemo(() => {
    const daysNumber = Number(days);

    const rate = rateByType[vehicleType] ?? 0;
    const newSubtotal = rate * daysNumber;
    const newInsurance = hasInsurance ? 8 * daysNumber : 0;
    const newTotal = newSubtotal + newInsurance;
    setSubtotal(newSubtotal);
    setInsurance(newInsurance);
    setTotal(newTotal);
  }, [vehicleType, days, hasInsurance]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Costo por días</Text>

      <Text style={{ marginTop: 10 }}>Tipo de vehiculo</Text>
      <View style={{ borderWidth: 1, borderRadius: 8, marginTop: 6, overflow: "hidden", width: 240 }}>
        <Picker selectedValue={vehicleType} onValueChange={(v) => setVehicleType(String(v))}>
          <Picker.Item label="Económico" value="economico" />
          <Picker.Item label="SUV" value="suv" />
          <Picker.Item label="Camioneta" value="camioneta" />
        </Picker>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Número de días</Text>
        <TextInput value={days} onChangeText={setDays} keyboardType="numeric" style={styles.input} />

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Seguro diario (+$8 por día)</Text>
          <Switch value={hasInsurance} onValueChange={setHasInsurance} />
        </View>

      </View>

      <View style={styles.card}>
        <Text style={styles.rline}>Subtotal: ${money(subtotal)}</Text>
        <Text style={styles.rline}>Seguro: ${money(insurance)}</Text>
        <Text style={styles.total}>Total: ${money(total)}</Text>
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
  total: { fontWeight: "900", marginTop: 10, fontSize: 18 },
});