import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";

export default function Explore() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const saveData = async () => {
    if (!name) {
      Alert.alert("กรุณากรอกชื่อ");
      return;
    }

    const stored = await AsyncStorage.getItem("myData");
    const oldData = stored ? JSON.parse(stored) : [];

    const newData = [...oldData, { name, image }];

    await AsyncStorage.setItem("myData", JSON.stringify(newData));

    Alert.alert("บันทึกสำเร็จ");
    setName("");
    setImage("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>เพิ่มข้อมูล</Text>

      <TextInput
        placeholder="ชื่อ"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="ลิงก์รูป (ใส่หรือไม่ใส่ก็ได้)"
        style={styles.input}
        value={image}
        onChangeText={setImage}
      />

      <TouchableOpacity style={styles.button} onPress={saveData}>
        <Text style={styles.buttonText}>บันทึกข้อมูล</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#667eea",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
