import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";

export default function App() {
  return (
    <>
      <View style={styles.container}>
        <StatusBar style="auto" />
        <View style={styles.navbar}>
          <Text>App de gestion escolar</Text>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffffff",
    alignItems: "center",
    justifyContent: "top",
  },
  navbar: {
    height: 60,
    width: "100%",
    marginTop: "12%",
    backgroundColor: "#45df16ff",
  },
});
