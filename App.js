import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import TaskCard from "./src/components/TaskCard";
import SearchBar from "./src/components/SearchBar";
import EditModal from "./src/components/EditTask";
import AddTask from "./src/components/AddTask";
//import { retrySymbolicateLogNow } from "react-native/types_generated/Libraries/LogBox/Data/LogBoxData";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 20,
        paddingTop: 40,
    },
    header: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
    adicionar: {
        position: "absolute",
        bottom: 30,
        right: 30,
        backgroundColor: "#007BFF",
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
    },
    adicionarText: {
        color: "#fff",
        fontSize: 24,
        fontWeight: "bold",
    }
});

export default function App() {
    const [tasks, setTasks] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [addVisible, setAddVisible] = useState(false);
    const [editVisible, setEditVisible] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);

    const addTask = (newTask) => {
        setTasks((prevTasks) => [...prevTasks, { ...newTask, id: Date.now().toString() }]);
        setAddVisible(false);
    };

    const updateTask = (updatedTask) => {
        setTasks((prevTasks) => prevTasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
        setEditVisible(false);
    };

    const deleteTask = (id) => setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));

    const openEdit = (task) => {
        setSelectedTask(task);
        setEditVisible(true);
    };

    const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(searchText.toLowerCase()));

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Todo List</Text>
            <SearchBar value={searchText} onChangeText={setSearchText} />
            <FlatList
                data={filteredTasks}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TaskCard
                        item={item}
                        onDelete={() => deleteTask(item.id)}
                        onEdit={() => openEdit(item)}
                    />
                )}
            />
            <TouchableOpacity style={styles.adicionar} onPress={() => setAddVisible(true)}>
                <Text style={styles.adicionarText}>+</Text>
            </TouchableOpacity>
            <AddTask
                visible={addVisible}
                onClose={() => setAddVisible(false)}
                onSave={addTask}
            />
            <EditModal
                visible={editVisible}
                taskData={selectedTask}
                onSave={updateTask}
                onClose={() => setEditVisible(false)}
            />
        </View>
    );
}
