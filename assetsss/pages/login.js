import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

import { useNavigation } from '@react-navigation/native';

export default function Login() {
    const navigation = useNavigation()

    const [usuario, setUsuario] = useState("");
    const [senha, setSenha] = useState("");




    return (
        <View style={styles.container}>

            <Text style={styles.text}>BEM-VINDOS</Text>
            <View style={styles.bottom}>


                <TextInput
                    style={styles.txtin}
                    placeholder="Digite seu nome"
                    value={usuario}
                    onChangeText={(value) => setUsuario(value)}
                />
                <TextInput
                    style={styles.txtin}
                    placeholder="Digite sua senha"
                    value={senha}
                    onChangeText={(value) => setSenha(value)}
                    secureTextEntry={true} />

                <Button title="ENTRAR" color="#425696" onPress={() => {
                    if (usuario === "Thu" && senha === "123") {
                        alert("LOGIN EFETUADO COM SUCESSO!")
                        navigation.navigate("Home", { usuario: usuario })
                    } else if (usuario === "" || senha === "") {
                        alert("DIGITE SEU NOME OU SENHA POR FAVOR!")
                    } else {
                        alert("NOME OU SENHA NÃO EFETUADOS!")
                    }
                }} />


            </View>
            <Text>Não tem login? Se cadastre agora</Text>
            <Button title="CADASTRAR" color="#5B64A4" onPress={() => navigation.navigate("Cadastro")} />
            <StatusBar style="auto" />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#7198D9',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        gap: 10,
    },
    bottom: {
        gap: 10,
        backgroundColor: "#A2BBE6",
        padding: 30,
        justifyContent: "center",
        alignItems: "center",
        borderTopRightRadius: 25,
        borderTopLeftRadius: 25,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25
    },
    txtin: {
        backgroundColor: "#ebf0fa5c",
        height: 25,
        width: 160,
    },
    text: {
        fontSize: 30,
        padding: 30,
        fontWeight: "bold",
        color: "#19325D",
    }
});
