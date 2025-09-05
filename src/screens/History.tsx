// History.tsx
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
export default function History(){
  return <View style={styles.c}><Text style={styles.t}>Historial (próximo paso)</Text></View>;
}
const styles = StyleSheet.create({ c:{flex:1, backgroundColor:colors.bg, alignItems:"center", justifyContent:"center"}, t:{color:colors.text} });


