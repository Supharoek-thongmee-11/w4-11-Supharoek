import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"
import { Button, StyleSheet, Text, TextInput, View } from "react-native"

export default function Home(){
  const [username,setusername] = useState("")
  const [savedUsername,setsavedusername] = useState ("")

  useEffect(() => {
    loadusername()
  }, [])

  async function saveusername(){
    await AsyncStorage.setItem('username',username)
    setsavedusername(username)
    setusername('')
  }

  async function loadusername(){
    const value = await AsyncStorage.getItem('username')
    setsavedusername(value?.toString() ?? "")
  }

  async function removeusername(){
    await AsyncStorage.removeItem('username')
    setsavedusername('')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.TextTitle}>ผู้ใข้งานปัจจุบัน : {savedUsername} </Text>
      <TextInput
        placeholder = "กรอกชื่อผู้ใช้งาน"
        style = {styles.input}
        value={username}
        onChangeText={setusername}
      />
      <Button title="บันทึก" onPress={saveusername}/>
      <Button title="ลบ" onPress={removeusername}/>
    </View>
  )
}

const styles = StyleSheet.create({
  input : {
    borderWidth : 1,
    width : "80%"
  },
  TextTitle : {
    fontSize : 18,
    fontWeight : "700"
  },
  container : {
    flex : 1,
    justifyContent : "center",
    alignItems : "center",
    gap : 10
  }
})