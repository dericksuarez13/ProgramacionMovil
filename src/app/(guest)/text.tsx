import { Screen } from '@/layout/common/screen';
import { Text } from '@/ui/common/text';
import { View } from 'react-native';

export default function Test() {
    return (
        <Screen>
            <View
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <Saludar />
            </View>
        </Screen>
    );
}

function Saludar() {
    return (
        <Text
            style={{
                fontSize: 28,
                fontWeight: 'bold',
                color: '#FFFFFF',
                textAlign: 'center',
            }}
        >
            Hola a todos
        </Text>
    );
}
