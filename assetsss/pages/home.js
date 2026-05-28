import { StatusBar } from 'expo-status-bar';

import { StyleSheet, Text, View, Button } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { useRoute } from '@react-navigation/native';

export default function Cadastro() {
    const navigation = useNavigation()

    const route = useRoute();
    const { usuario } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.text}>BEM-VINDO {usuario}</Text>
            <View style={styles.bottom}>

                <Text>Seja bem-vindo ao meu site</Text>
                <Button title="Retornar para login" color="#425696" onPress={() => navigation.navigate("Login")} />

            </View>
            <StatusBar style="auto" />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#7198d9',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        gap: 50
    },
    bottom: {
        gap: 10,
        backgroundColor: "#A2BBE6",
        padding: 30,
        justifyContent: "center",
        // alignItems: "center",
        borderTopRightRadius: 25,
        borderTopLeftRadius: 25,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25
    },
    txtin: {
        backgroundColor: "#EBF0FA",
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