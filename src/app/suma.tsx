import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

export default function SumaScreen() {
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [resultado, setResultado] = useState<number | null>(null);

    const sumar = () => {
        setResultado((Number(a) || 0) + (Number(b) || 0));
    };

    return (
        <View style={{ padding: 24, gap: 12 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#ffffff' }}>
                Suma de dos números
            </Text>
            <TextInput
                placeholder="Número 1"
                placeholderTextColor="#cbd5e1"
                keyboardType="numeric"
                value={a}
                onChangeText={setA}
                style={{ borderWidth: 1, borderColor: '#ffffff', color: '#ffffff', padding: 8 }}
            />
            <TextInput
                placeholder="Número 2"
                placeholderTextColor="#cbd5e1"
                keyboardType="numeric"
                value={b}
                onChangeText={setB}
                style={{ borderWidth: 1, borderColor: '#ffffff', color: '#ffffff', padding: 8 }}
            />
            <Button title="Sumar" onPress={sumar} />
            {resultado !== null && (
                <Text style={{ fontSize: 18, color: '#ffffff' }}>Resultado: {resultado}</Text>
            )}
        </View>
    );
}
