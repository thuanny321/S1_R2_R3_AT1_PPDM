import { StatusBar } from 'expo-status-bar';

import { useState } from 'react';

import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

import { useNavigation } from '@react-navigation/native';

export default function Cadastro() {
    const navigation = useNavigation()


    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [usuario, setUsuario] = useState("");


    return (
        <View style={styles.container}>

            <Text style={styles.text}>BEM-VINDOS</Text>
            <Text style={{ marginBottom: 40, fontSize: 30, color: "#19325D", fontWeight: "bold" }}>Cadastrar</Text>
            <View style={styles.bottom}>



                <TextInput
                    style={styles.txtin}
                    placeholder="Digite seu nome"
                    value={usuario}
                    onChangeText={(value) => setUsuario(value)}
                />
                <TextInput
                    style={styles.txtin}
                    placeholder="Digite seu E-mail"
                    value={email}
                    onChangeText={(value) => setEmail(value)}
                />

                <TextInput
                    style={styles.txtin}
                    placeholder="Digite sua senha"
                    value={senha}
                    onChangeText={(value) => setSenha(value)}
                    secureTextEntry={true} />

                <Button title="Cadastrar" color="#5B64A4" onPress={() => navigation.navigate("Home", { usuario: usuario })} />


            </View>
            <Button title="Login " color="#425696" onPress={() => navigation.navigate("Login")} />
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
    txtin: {
        backgroundColor: "#ebf0fa5c",
        height: 25,
        width: 160,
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
    text: {
        fontSize: 30,
        paddingBottom: 5,
        color: "#19325D",
        fontWeight: "bold"

    }

});
