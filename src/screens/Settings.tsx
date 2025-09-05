// Settings.tsx
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
export default function Settings(){
  return <View style={styles.c}><Text style={styles.t}>Ajustes (próximo paso)</Text></View>;
}
const styles = StyleSheet.create({ c:{flex:1, backgroundColor:colors.bg, alignItems:"center", justifyContent:"center"}, t:{color:colors.text} });