import AsyncStorage from "@react-native-async-storage/async-storage";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AuthSession } from "../../src/providers/AuthContext";

export default function Index(){
    const {setIsSession} = AuthSession()
    const LogOut = async ()=>{
        await AsyncStorage.removeItem("@session")
        setIsSession(false)
    }

    return(
        <View>
            <Text>Inicio</Text>
            <Pressable onPress={LogOut} style={styles.Btn}>
                <Text>Log Out</Text>
            </Pressable>
        </View>
    )
}
const styles = StyleSheet.create({
    Btn:{
        Background:"#c05c5c",
    },
})