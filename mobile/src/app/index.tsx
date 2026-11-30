import {View, Text, StyleSheet} from 'react-native';

export default function FeedScreen(){
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.imagePlaceholder}>
                    <Text style={styles.image}>Item Photo</Text>
                </View>
                <Text style={styles.itemName}> Item Name </Text>
                <Text style={styles.itemDetails}> Item Details </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, justifyContent: 'center', alignItems: 'center' , backgroundColor: '#ffffff'},
    title: { fontSize: 24, fontWeight: 'bold'},
    card: {borderWidth: 2, borderColor: '#000000', borderRadius: 16, padding: 10, backgroundColor: '#faf9f8'},
    imagePlaceholder: {height: 550, width: 350, backgroundColor: '#eee', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginBottom: 12},
    image: {color: '#707070', fontSize: 16},
    itemName: {fontSize: 18, fontWeight: 'bold', marginBottom: 4},
    itemDetails: {fontSize: 16, color: '#707070'}
});