import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  //   Basculer l'état "terminé" d'une tâche
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Ajouter une nouvelle tâche
  const addTask = () => {
    if (text.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: text,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setText("");
  };

  // Supprimer une tâche
  const removeTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ma TodoList</Text>

      {/* Input pour ajouter une nouvelle tâche et bouton pour l'ajouter */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Nouvelle tâche..."
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Ajouter</Text>
        </TouchableOpacity>
      </View>

      {/* Liste des tâches avec possibilité de les marquer comme terminées, de les supprimer */}
      <ScrollView style={{ flex: 1 }}>
        {tasks.map((item) => (
          <View
            key={item.id}
            style={[
              styles.taskItem,
              item.completed && styles.taskItemCompleted,
            ]}
          >
            {/* Contenu de la tâche */}
            <View style={styles.taskContent}>
              {/* Pour marquer la tâche comme terminée */}
              <TouchableOpacity
                style={[
                  styles.checkbox,
                  item.completed && styles.checkboxCompleted,
                ]}
                onPress={() => toggleTask(item.id)}
              >
                {item.completed && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
              <Text style={item.completed ? styles.taskDone : styles.taskText}>
                {item.title}
              </Text>
            </View>

            {/* Boutons pour supprimer ou modifier la tâche */}
            <View style={styles.buttonsContainer}>
              <TouchableOpacity onPress={() => removeTask(item.id)}>
                <Text style={styles.deleteButtonText}>Supprimer</Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Text style={styles.modifyButtonText}>Modifier</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#ffffff",
    width: "100%",
    height: "100%",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  inputRow: {
    flexDirection: "row",
    marginBottom: 20,
  },

  input: {
    flex: 3,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
  },

  addButton: {
    backgroundColor: "#636363",
    paddingHorizontal: 20,
    justifyContent: "center",
    marginLeft: 10,
    borderRadius: 5,
  },

  addButtonText: {
    color: "#fff",
    fontSize: 20,
  },

  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    backgroundColor: "#7e7b7dc6",
    borderRadius: 5,
    marginBottom: 10,
  },

  taskItemCompleted: {
    backgroundColor: "#2b2a2a",
  },

  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#fff",
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  checkboxCompleted: {
    backgroundColor: "#4CAF50",
    borderColor: "#4CAF50",
  },

  checkmark: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  taskContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  buttonsContainer: {
    flexDirection: "row",
    gap: 10,
  },

  taskText: {
    fontSize: 16,
    flex: 1,
    marginRight: 15,
    color: "#fff",
  },

  taskDone: {
    fontSize: 16,
    textDecorationLine: "line-through",
    color: "#999",
    flex: 1,
    marginRight: 15,
  },

  deleteButtonText: {
    color: "white",
    marginTop: 5,
    backgroundColor: "#b60505",
    paddingHorizontal: 10,
    borderRadius: 5,
  },

  modifyButtonText: {
    color: "black",
    marginTop: 5,
    backgroundColor: "#0088ff",
    paddingHorizontal: 10,
    borderRadius: 5,
  },
});

export default TodoList;
