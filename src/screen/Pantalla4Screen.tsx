import { View, StyleSheet, Text } from "react-native"

export const Pantalla4Screen = () => {
 return (
    <View style={styles.container}>
        <Text style={styles.box1}></Text>
        <Text style={styles.box2}></Text>
        <Text style={styles.box3}></Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#6494A1',
        justifyContent: 'space-between',
    },
    box1: {
        backgroundColor: 'blue',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        alignSelf: 'flex-start',
    },
    box2: {
        backgroundColor: 'orange',
        width: 100,
        height: 100,
        borderColor: 'white',
        borderWidth: 10,
        alignSelf: 'center'
    },
    box3: {
        backgroundColor: 'cyan',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        alignSelf: 'flex-end'
    }
})