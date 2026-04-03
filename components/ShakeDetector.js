import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { Accelerometer } from 'expo-sensors';

export default function ShakeDetector() {
    const [data, setData] = useState({ x: 0, y: 0, z: 0 });
    const [message, setMessage] = useState('Stable');

    useEffect(() => {
        Accelerometer.setUpdateInterval(300);

        const subscription = Accelerometer.addListener((values) => {
            setData(values);

            const seuil = 1.5;
            if (
                Math.abs(values.x) > seuil ||
                Math.abs(values.y) > seuil ||
                Math.abs(values.z) > seuil
            ) {
                setMessage('Mouvement détecté');
            } else {
                setMessage('Stable');
            }
        });

        return () => subscription.remove();
    }, []);

    return (
        <View style={{ padding: 20 }}>
            <Text>{message}</Text>
            <Text>x: {data.x.toFixed(2)}</Text>
            <Text>y: {data.y.toFixed(2)}</Text>
            <Text>z: {data.z.toFixed(2)}</Text>
        </View>
    );
}
