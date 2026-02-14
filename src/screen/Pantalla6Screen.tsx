import { View, Text, StyleSheet } from "react-native"

export const Pantalla6Screen = () => {
 return (
    <View style={styles.container}>
        <Text style={styles.boxBlue}></Text>
        <Text style={styles.boxOrange}></Text>
        <Text style={styles.boxCyan}></Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'gray'
    },
    boxBlue: {
        flex:2,
        backgroundColor: 'blue',
        borderWidth: 10,
        borderColor: 'white',
    },
    boxOrange: {
        flex:2,
        backgroundColor: 'orange',
        borderWidth: 10,
        borderColor: 'white',
    },
    boxCyan: {
        flex: 4,
        backgroundColor: 'cyan',
        borderWidth: 10,
        borderColor: 'white',
    }
})