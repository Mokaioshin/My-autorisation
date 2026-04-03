import { AccelerometerSensor } from "expo-sensors/build/Accelerometer";
import { useState } from "react";

export default function TiltDetector() {

    const [data, setData] = useState({x:0, y:0});
    const [message, setMessage] = useState('Stable');

   useEffect(() => {
    AccelerometerSensor.setUpdateInterval(300);

    const subscription = AccelerometerSensor.addListener((values) => {
        setData(values);
        const seuil = 0.5;
        if (Math.abs(values.x) > seuil) {
            setMessage('Inclinaison détectée');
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
    </View>
   );
}

    