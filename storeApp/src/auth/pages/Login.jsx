import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AuthSession } from "../../providers/AuthContext";

export default function LoginUser() {

    // Cosntante para la url base de la API
    const urlApi = process.env.EXPO_PUBLIC_API_URL;


    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const {setIsSession} = AuthSession()

    const accesUserLogin = async () => {

        try {
            const login = await axios.post(`${urlApi}auth/login`, { email, password })

            if(login.data.success){
                await AsyncStorage.setItem("@session", JSON.stringify(login.data.data.user))
                setIsSession(login.data.data.user)
            }

        } catch (error) {
            console.error(error)
        }
    }

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>SISI</Text>
            <Text>Inicio de sesión</Text>
            <View>
                <Text>Usuario</Text>
                <TextInput
                    style={styles.TextInputs}
                    placeholder="Correo"
                    onChangeText={setEmail}
                />
                <Text>Contraseña</Text>
                <TextInput
                    style={styles.TextInputs}
                    placeholder="Conraseña"
                    onChangeText={setPassword}
                />

                <Pressable

                    onPress={accesUserLogin}
                    style={styles.btn}>
                    <Text>ACCEDER</Text>
                </Pressable>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    TextInputs: {
        border: '1px solid black',
        height: 45,
        width: 350,
        borderRadius: 9,
        paddingLeft: 8
    },
    btn: {
        height: 45,
        width: 350,
        marginTop: 15,
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'blue'
    }
})