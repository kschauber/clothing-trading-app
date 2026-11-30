import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import {useRouter} from 'expo-router'

export default function OnboardingScreen() {
    const router = useRouter();
    const [size, setSize] = useState('');
    const [style, setStyle] = useState('');
    const [city, setCity] = useState('');
    const [school, setSchool] = useState('');

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tell Us About You</Text>

            <TextInput style={styles.input} placeholder="Clothing Size (e.g., M, 32W)" value={size} onChangeText={setSize} />
            <TextInput style={styles.input} placeholder="Preferred Style (e.g., Streetwear, Vintage)" value={style} onChangeText={setStyle} />
            <TextInput style={styles.input} placeholder="City" value={city} onChangeText={setCity} />
            <TextInput style={styles.input} placeholder="School / University" value={school} onChangeText={setSchool} />

            
            <TouchableOpacity style={styles.button} onPress={() => router.replace('/(tabs)/feed')}>
                <Text style={styles.buttonText}>Continue</Text>
            </TouchableOpacity>
        
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
    title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 14, marginBottom: 14, fontSize: 16, backgroundColor: '#fafafa' },
    button: { backgroundColor: '#000', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 10 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});