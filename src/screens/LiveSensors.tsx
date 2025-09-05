import { View, Text, StyleSheet } from "react-native";
import SensorCard from "../components/SensorCard";
import { useEffect, useState } from "react";
import { colors } from "../theme/colors";

export default function Dashboard() {
  const [h1, setH1] = useState(42);
  const [h2, setH2] = useState(47);
  const [t1, setT1] = useState(21.8);

  // Mock: actualiza cada 3s para simular lectura
  useEffect(() => {
    const id = setInterval(() => {
      setH1((v) => clamp(v + rand(-2, 2), 0, 100));
      setH2((v) => clamp(v + rand(-2, 2), 0, 100));
      setT1((v) => clamp(parseFloat((v + rand(-0.5, 0.5)).toFixed(1)), -10, 60));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SoilScope</Text>

      <View style={styles.grid}>
        <View style={styles.col}>
          <SensorCard label="Humedad 1" value={h1} unit="%" color={colors.moisture} subtitle="Sensor suelo A" />
        </View>
        <View style={styles.col}>
          <SensorCard label="Humedad 2" value={h2} unit="%" color={colors.moisture} subtitle="Sensor suelo B" />
        </View>
        <View style={styles.col}>
          <SensorCard label="Temperatura" value={t1} unit="°C" color={colors.temp} subtitle="Aire / Suelo" />
        </View>
      </View>
    </View>
  );
}

function rand(min:number, max:number){ return Math.random() * (max - min) + min; }
function clamp(v:number, lo:number, hi:number){ return Math.max(lo, Math.min(hi, v)); }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12, // RN 0.79 lo soporta
  },
  // wrapper para forzar 3 columnas responsivas
  col: {
    flexBasis: "31%", // 3 por fila con gap
    flexGrow: 1,
    minWidth: 110,
  },
});

