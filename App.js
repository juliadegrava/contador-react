import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';

export default function App() {
    const [contador, setContador] = useState(0);

    const incrementar = () => {
        setContador(contador + 1);
    };

    const decrementar = () => {
        setContador(contador - 1);
    };

    const resetar = () => {
        setContador(0);
    };

    return (
        <View style={styles.container}>
            <Image style={[styles.coringa]} source={require('./assets/coringa.png')} />

            <Text style={styles.titulo}>Contador Digital</Text>

            <Text style={styles.numero}>{contador}</Text>

            <View style={styles.linhaDeBotoes}>
                <TouchableOpacity style={[styles.botao, styles.botaoMenos]} onPress={decrementar}>
                    <Text style={styles.textoBotao}>-</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.botao, styles.botaoReset]} onPress={resetar}>
                    <Text style={styles.textoBotao}>Reset</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.botao, styles.botaoMais]} onPress={incrementar}>
                    <Text style={styles.textoBotao}>+</Text>
                </TouchableOpacity>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#272727',
        justifyContent: 'center',
        alignItems: 'center',
    },
    titulo: {
        fontSize: 25,
        color: '#ffffff',
        marginBottom: 10,
    },
    numero: {
        fontSize: 80,
        fontWeight: 'bold',
        color: '#fff',
    },
    linhaDeBotoes: {
        flexDirection: 'row',
        marginTop: 20,
    },
    botao: {
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        marginHorizontal: 10,
    },
    botaoMais: {
        backgroundColor: '#964ee9',
    },
    botaoMenos: {
        backgroundColor: '#077910',
    },
    botaoReset: {
        width: 100,
        backgroundColor: '#474747',
    },
    textoBotao: {
        color: '#fff',
        fontSize: 30,
        fontWeight: 'bold',
    },

    coringa: {
        flexDirection: 'row',
        width: 250,
        height: 370,
        marginBottom: 50,
    },
});
