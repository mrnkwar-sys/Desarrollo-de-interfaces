import { StyleSheet, Text, View } from "react-native";

export default function PostScreen(){
    return (
        <View style={styles.container}>
            <Text>2.1. Pestaña anidada: POSTS</Text>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e3f2fd',
  },
});