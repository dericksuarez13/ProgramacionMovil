import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function CalculadoraAreaRectangulo() {
    const [base, setBase] = useState('');
    const [altura, setAltura] = useState('');
    const [area, setArea] = useState<number | null>(null);

    const calcularArea = () => {
        if (base.trim() === '' || altura.trim() === '') {
            setArea(null);
            return;
        }
        const b = parseFloat(base);
        const h = parseFloat(altura);
        if (!isNaN(b) && !isNaN(h)) {
            setArea(b * h);
        } else {
            setArea(null);
        }
    };

    return (
        <View style={styles.box}>
            <Text style={styles.title}>Área del Rectángulo</Text>
            <TextInput
                style={styles.input}
                placeholder="Base (Ej: 5)"
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={base}
                onChangeText={(text) => {
                    setBase(text);
                    if (text.trim() === '') setArea(null);
                }}
            />
            <TextInput
                style={styles.input}
                placeholder="Altura (Ej: 3)"
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={altura}
                onChangeText={(text) => {
                    setAltura(text);
                    if (text.trim() === '') setArea(null);
                }}
            />
            <Pressable style={styles.button} onPress={calcularArea}>
                <Text style={styles.buttonText}>Calcular área</Text>
            </Pressable>
            {area !== null && <Text style={styles.result}>El área es: {area}</Text>}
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
