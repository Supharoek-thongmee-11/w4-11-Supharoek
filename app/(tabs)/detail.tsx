import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function Detail() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const stored = await AsyncStorage.getItem("myData");
    if (stored) {
      setData(JSON.parse(stored));
    } else {
      setData([]);
    }
  };

  const deleteItem = (index: number) => {
    Alert.alert(
      "ยืนยันการลบ",
      "คุณต้องการลบข้อมูลนี้ใช่ไหม?",
      [
        { text: "ยกเลิก", style: "cancel" },
        {
          text: "ลบ",
          style: "destructive",
          onPress: async () => {
            const newData = [...data];
            newData.splice(index, 1);
            setData(newData);
            await AsyncStorage.setItem("myData", JSON.stringify(newData));
          },
        },
      ]
    );
  };

  return (
    <LinearGradient colors={["#FF9A9E", "#FAD0C4"]} style={styles.container}>
      <Text style={styles.title}>ลบข้อมูล</Text>

      <FlatList
        data={data}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            {item.image ? (
              <Image
                source={{ uri: item.image }}
                style={styles.image}
              />
            ) : null}

            <Text style={styles.name}>{item.name}</Text>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteItem(index)}
            >
              <Text style={{ color: "white" }}>ลบ</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </LinearGradient>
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
    color: "white",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    alignItems: "center",
    elevation: 5,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  deleteBtn: {
    backgroundColor: "#ff4d6d",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
});
