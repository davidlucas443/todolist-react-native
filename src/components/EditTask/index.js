import React, { useState, useEffect } from "react";
import { Modal, View, Text, TextInput, TouchableOpacity } from "react-native";
import { styles } from "./style.js";

export default function EditModal({ visible, taskData, onClose, onSave }) {
    const [task, setTask] = useState(taskData || { title: "", description: "", priority: "", start: "", end: "" });

    useEffect(() => {
        if (taskData) setTask(taskData);
    }, [taskData]);

    const handleSave = () => {
        onSave(task);
    };

    return (
        <Modal visible={visible} animationType="fade">
            <View style={styles.modal}>
                <Text style={styles.titulo}>Editar tarefa</Text>
                <TextInput
                    value={task.title}
                    style={styles.input}
                    placeholder="Título"
                    onChangeText={(text) => setTask({ ...task, title: text })}
                />
                <TextInput
                    value={task.description}
                    style={styles.input}
                    placeholder="Descrição"
                    onChangeText={(text) => setTask({ ...task, description: text })}
                />
                <TextInput
                    value={task.priority}
                    style={styles.input}
                    placeholder="Prioridade"
                    onChangeText={(text) => setTask({ ...task, priority: text })}
                />
                <TextInput
                    value={task.start}
                    style={styles.input}
                    placeholder="Data de início"
                    onChangeText={(text) => setTask({ ...task, start: text })}
                />
                <TextInput
                    value={task.end}
                    style={styles.input}
                    placeholder="Data de fim"
                    onChangeText={(text) => setTask({ ...task, end: text })}
                />
                <TouchableOpacity style={styles.button} onPress={handleSave}>
                    <Text style={styles.btnText}>Atualizar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                    <Text style={styles.txtCancelar}>Voltar</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    );
}
