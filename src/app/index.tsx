import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string | null;
};

type FilterType = "all" | "active" | "completed";

export default function HomeScreen() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskText, setTaskText] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  // Date Picker State
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Edit Modal State
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editText, setEditText] = useState("");

  // 1. Load tasks on startup
  useEffect(() => {
    loadTasks();
  }, []);

  // 2. Save tasks whenever they change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const loadTasks = async () => {
    try {
      const saved = await AsyncStorage.getItem("@todo_tasks");
      if (saved) setTasks(JSON.parse(saved));
    } catch (e) {
      console.error("Failed to load tasks", e);
    }
  };

  const saveTasks = async (newTasks: Task[]) => {
    try {
      await AsyncStorage.setItem("@todo_tasks", JSON.stringify(newTasks));
    } catch (e) {
      console.error("Failed to save tasks", e);
    }
  };

  // 3. CRUD Operations
  const addTask = () => {
    if (taskText.trim() === "") return;
    const newTask: Task = {
      id: Date.now().toString(),
      title: taskText,
      completed: false,
      dueDate: selectedDate ? selectedDate.toLocaleDateString() : null,
    };
    setTasks([...tasks, newTask]);
    setTaskText("");
    setSelectedDate(null); // Reset date after adding
  };

  const deleteTask = (id: string) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => setTasks(tasks.filter((t) => t.id !== id)),
      },
    ]);
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // 4. Edit Logic
  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setEditText(task.title);
    setEditModalVisible(true);
  };

  const saveEditedTask = () => {
    if (!editingTask || editText.trim() === "") return;
    setTasks(
      tasks.map((t) =>
        t.id === editingTask.id ? { ...t, title: editText } : t
      )
    );
    setEditModalVisible(false);
    setEditingTask(null);
  };

  // 5. Filtering Logic
  const getFilteredTasks = () => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  };

  // Date Picker Handlers
  const onChangeDate = (event: any, date?: Date) => {
    setShowDatePicker(Platform.OS === "ios"); // Keep open on iOS
    if (date) setSelectedDate(date);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.headerContainer}>
        <Text style={styles.title}>My Daily Tasks</Text>
        <Text style={{ fontSize: 16, color: '#666', marginBottom: 5 }}>Manage your day efficiently.</Text>
        <Text style={styles.subtitle}>
          {tasks.filter((t) => !t.completed).length} tasks remaining
        </Text>
      </View>

      {/* Input Section */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task..."
          value={taskText}
          onChangeText={setTaskText}
          onSubmitEditing={addTask} // Add on enter
        />
        <TouchableOpacity
          style={styles.dateBtn}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={{ fontSize: 20 }}>📅</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* Show chosen date */}
      {selectedDate && (
        <Text style={styles.selectedDateText}>
          Due: {selectedDate.toLocaleDateString()}
          <Text
            style={{ color: "red", fontWeight: "bold" }}
            onPress={() => setSelectedDate(null)}
          >
            {" "}
            (Clear)
          </Text>
        </Text>
      )}

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate || new Date()}
          mode="date"
          display="default"
          onChange={onChangeDate}
        />
      )}

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {(["all", "active", "completed"] as FilterType[]).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            onPress={() => setFilter(f)}
          >
            <Text
              style={[
                styles.filterText,
                filter === f && styles.filterTextActive,
              ]}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Task List */}
      <FlatList
        data={getFilteredTasks()}
        keyExtractor={(item) => item.id}
        style={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>All clear! No tasks here.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <TouchableOpacity
              style={styles.taskTextContainer}
              onPress={() => toggleTask(item.id)}
            >
              <Text
                style={[styles.taskText, item.completed && styles.completedText]}
              >
                {item.completed ? "✅" : "⬜"} {item.title}
              </Text>
              {item.dueDate && (
                <Text style={styles.dueDateText}>📅 {item.dueDate}</Text>
              )}
            </TouchableOpacity>

            <View style={styles.actions}>
              <TouchableOpacity onPress={() => openEditModal(item)}>
                <Text style={styles.editBtn}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: "/screens/DetailsScreen",
                    params: { id: item.id, title: item.title, date: item.dueDate || "None" },
                  })
                }
              >
                <Text style={styles.detailsBtn}>View</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteTask(item.id)}>
                <Text style={styles.deleteBtn}>Del</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Edit Modal */}
      <Modal visible={isEditModalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Task</Text>
            <TextInput
              style={styles.input}
              value={editText}
              onChangeText={setEditText}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#ccc" }]}
                onPress={() => setEditModalVisible(false)}
              >
                <Text>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#e67e22" }]}
                onPress={saveEditedTask}
              >
                <Text style={{ color: "#fff" }}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
  headerContainer: { marginTop: 40, marginBottom: 20 },
  title: { fontSize: 32, fontWeight: "bold", color: "#333" },
  subtitle: { fontSize: 16, color: "#888", marginTop: 5 },
  inputContainer: { flexDirection: "row", marginBottom: 10 },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  dateBtn: { padding: 15, justifyContent: "center", backgroundColor: "#fff", marginLeft: 10, borderRadius: 8, borderWidth: 1, borderColor: "#ddd" },
  addButton: {
    backgroundColor: "#00ff2a",
    padding: 15,
    borderRadius: 8,
    marginLeft: 10,
    justifyContent: "center",
  },
  addButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  selectedDateText: { color: "#007AFF", marginBottom: 15, fontWeight: "600" },
  filterContainer: { flexDirection: "row", marginBottom: 15, gap: 10 },
  filterBtn: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20, backgroundColor: "#e0e0e0" },
  filterBtnActive: { backgroundColor: "#8e44ad" },
  filterText: { color: "#555", fontWeight: "600" },
  filterTextActive: { color: "#fff" },
  list: { flex: 1 },
  emptyText: { textAlign: "center", color: "#888", marginTop: 30, fontSize: 16 },
  taskItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  taskTextContainer: { flex: 1 },
  taskText: { fontSize: 16, fontWeight: "500" },
  completedText: { textDecorationLine: "line-through", color: "#aaa" },
  dueDateText: { fontSize: 12, color: "#e67e22", marginTop: 4 },
  actions: { flexDirection: "row", gap: 15, alignItems: "center" },
  editBtn: { color: "#f39c12", fontWeight: "bold" },
  detailsBtn: { color: "#007AFF", fontWeight: "600" },
  deleteBtn: { color: "#e74c3c", fontWeight: "bold", fontSize: 16 },
  modalContainer: { flex: 1, justifyContent: "center", backgroundColor: "rgba(0,0,0,0.5)", padding: 20 },
  modalContent: { backgroundColor: "#fff", padding: 20, borderRadius: 12 },
  modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  modalButtons: { flexDirection: "row", justifyContent: "flex-end", marginTop: 15, gap: 10 },
  modalBtn: { padding: 10, borderRadius: 8, minWidth: 80, alignItems: "center" },
});