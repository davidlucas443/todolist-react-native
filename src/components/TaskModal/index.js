import { Modal, View, Text, TextInput, TouchableOpacity } from "react-native";
import style from "./style.js";
import { use, useState } from "react";

export default function TaskModal({ visible, onClose, onSave, taskToEdit }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    priority: "",
  });

  useEfect(() => {
    if (taskToEdit) setForm(taskToEdit);
    else
      setForm({
        title: "",
        description: "",
        startDate: "",
        endDate: "",
        priority: "",
      });
  }, [taskToEdit, visible]);

  return (
    <Modal visible={visible} animation="slide">
      <View style={styles.modalBody}>
        <Text style={style.label}>
          {taskToEdit ? "Editar tarefa" : "Nova tarefa"}
        </Text>

        <TextInput
          style={style.input}
          placeholder="Título"
          value={form.title}
          onChangeText={(v) => setForm({ ...form, title: v })}
        />

        <TextInput
          style={style.input}
          placeholder="Descrição"
          value={form.description}
          onChangeText={(v) => setForm({ ...form, description: v })}
        />
        <TextInput
          style={style.input}
          placeholder="Data de início DD/MM"
          value={form.startDate}
          onChangeText={(v) => setForm({ ...form, startDate: v })}
        />
        <TextInput
          style={style.input}
          placeholder="Data de término DD/MM"
          value={form.endDate}
          onChangeText={(v) => setForm({ ...form, endDate: v })}
        />
        <TextInput
          style={style.input}
          placeholder="Prioridade: baixa, média ou alta"
          value={form.priority}
          onChangeText={(v) => setForm({ ...form, priority: v })}
        />
        
        <TouchableOpacity style={style.btnSave}
                            onPress={() => onSave(form)}>
            <Text style={style.btnText}>
                Salvar Tarefa
            </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onClose}>
            <Text style={style.btnCancelar}>
                Cancelar   
            </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}
