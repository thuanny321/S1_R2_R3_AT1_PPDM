import { NavigationContainer } from "@react-navigation/native"; // componente que  vai envolver a navegação do aplicativo
import { createNativeStackNavigator } from "@react-navigation/native-stack"; // importa função para criar uma navegador de pilha

import Home from "./assetsss/pages/home"
import Login from "./assetsss/pages/login";
import Cadastro from "./assetsss/pages/cadastro";

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Login">
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="Cadastro" component={Cadastro} />
                <Stack.Screen name="Login" component={Login} />
            </Stack.Navigator>
        </NavigationContainer>

    );
}  