import { Stack } from "expo-router";
import { AuthProvider, AuthSession } from "../src/providers/AuthContext";

function RootUserLayout() {

    const { isSession, setIsSession } = AuthSession()

    // if(!isSession){
    //     alert("Pailas")
    // }

            console.log(isSession)

    return (
        <Stack>
            <Stack.Protected guard={!!isSession}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack.Protected>
             <Stack.Protected guard={!isSession}>
                <Stack.Screen name="login" options={{ headerShown: false }} />
            </Stack.Protected>
        </Stack>
    )
}



export default function Layout() {
    return (
        <AuthProvider>
            <RootUserLayout />

        </AuthProvider>
    )
}