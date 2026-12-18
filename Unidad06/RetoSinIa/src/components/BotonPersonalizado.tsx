import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';

type Props = {
    onAddToCart: () => void
}

export function BotonPersonalizado({onAddToCart} : Props){
    return (
        <View>
            <Pressable onPress={onAddToCart} style={styles.button}>
                <Text style={styles.buttonText}>Add to Cart</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    button: {
        margin: 5,
        padding: 10,
        borderRadius: 15,
        justifyContent: 'center',
        backgroundColor: '#dd6f93',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.25)'
    },
    buttonText: {
        fontWeight: 'bold',
        color: '#fff'
    },
});