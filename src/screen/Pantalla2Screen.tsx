import { View, StyleSheet, Text } from "react-native"


export const Pantalla2Screen = () => {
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
        justifyContent: 'center', // flex-star, flex-end, center
        flexWrap: 'wrap'
    },
    box1: {
        backgroundColor: 'blue',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
    },
    box2: {
        backgroundColor: 'orange',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
    },
    box3: {
        backgroundColor: 'cyan',
        width: '100%',
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
    }
})