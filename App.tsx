import React from "react";
import { SafeAreaView, StyleSheet, StatusBar, Platform } from "react-native";
import Calculator from "./src/components/Calculator";

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Calculator />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000", // match dark theme
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
});
