import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function CalculadoraEdad() {
    const [anioNacimiento, setAnioNacimiento] = useState('');
    const [edad, setEdad] = useState<number | null>(null);

    const calcularEdad = () => {
        if (anioNacimiento.trim() === '') {
            setEdad(null);
            return;
        }
        const anio = parseInt(anioNacimiento, 10);
        if (!isNaN(anio)) {
            setEdad(2026 - anio);
        } else {
            setEdad(null);
        }
    };

    return (
        <View style={styles.box}>
            <Text style={styles.title}>Calculadora de Edad</Text>
            <TextInput
                style={styles.input}
                placeholder="Año de nacimiento (Ej: 2005)"
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={anioNacimiento}
                onChangeText={(text) => {
                    setAnioNacimiento(text);
                    if (text.trim() === '') setEdad(null);
                }}
            />
            <Pressable style={styles.button} onPress={calcularEdad}>
                <Text style={styles.buttonText}>Calcular edad</Text>
            </Pressable>
            {edad !== null && <Text style={styles.result}>Su edad es: {edad} años</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    box: {
        padding: 16,
        borderWidth: 1,
        borderColor: '#555',
        borderRadius: 8,
        marginBottom: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#fff',
    },
    input: {
        borderWidth: 1,
        borderColor: '#666',
        borderRadius: 6,
        padding: 10,
        marginBottom: 10,
        color: '#fff',
    },
    button: {
        backgroundColor: '#2563eb',
        padding: 10,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    result: {
        marginTop: 10,
        fontSize: 16,
        color: '#fff',
    },
});
