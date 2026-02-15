import { View, Text, StyleSheet, FlatList, Image , TouchableOpacity} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export default function Index() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const stored = await AsyncStorage.getItem("myData");
    if (stored) {
      setData(JSON.parse(stored));
    }
  };

  return (
    <LinearGradient colors={["#667eea", "#764ba2"]} style={styles.container}>
      <Text style={styles.title}>คลังข้อมูลของคุณ</Text>

      <FlatList
        data={data}
        keyExtractor={(item, index) => index.toString()}
        ListEmptyComponent={
          <Text style={styles.empty}>ยังไม่มีข้อมูล</Text>
        }
        renderItem={({ item, index }) => (
  <TouchableOpacity style={styles.card}>
    
    {item.image && (
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />
    )}

    <Text style={styles.name}>{item.name}</Text>

  </TouchableOpacity>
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
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  empty: {
    color: "#fff",
    textAlign: "center",
    marginTop: 50,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 15,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
});
