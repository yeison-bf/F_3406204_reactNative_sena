import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, useContext, useEffect, useState } from "react"

// Creamos el contexto
const AuthContext = createContext(null)

// Función para el provedor de datos
export function AuthProvider({ children }) {

    // Constante para almacenar la sessión del usuario
    const [isSession, setIsSession] = useState(null)

    // Función para obtener los datos del usuario logueado del AsyncStorage
    const IsLoginUser = async () => {
        try {
            let user = await AsyncStorage.getItem("@session")
            if (user) {
                setIsSession(user)
            }
        } catch (error) {
            console.error(error)
        } 
    }

    useEffect(() => {
        IsLoginUser()
    }, [])

    return (
        <AuthContext.Provider value={{ isSession, setIsSession }} >
            {children}
        </AuthContext.Provider>
    )
}


// Constante para usar el Cotexto
export const AuthSession = () => useContext(AuthContext)




