import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import TodoList from "./src/components/TodoList";

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <TodoList className={styles.todoList} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  todoList: {
    width: "100%",
  },
});
