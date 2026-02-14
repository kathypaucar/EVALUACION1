import { View, StyleSheet } from "react-native"

export const Pantalla1Screen = () => {
return (
    <View style={styles.container}>
        <View style={styles.boxBlue}></View>
        <View style={styles.boxOrange} />
        <View style={styles.boxCyan}></View>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#593F69',
    },
    boxBlue: {
        width: 100,
        height: 100,
        backgroundColor: 'blue',
        borderWidth: 10,
        borderColor: 'white',
        position: 'absolute',
        top:0,
        right: 0
    },
    boxOrange: {
        width: 100,
        height: 700,
        backgroundColor: 'orange',
        borderWidth: 10,
        borderColor: 'white',
        position: 'absolute',
        top: 100,
        right: 0
    },
    boxCyan: {
        width: 100,
        height: 100,
        backgroundColor: 'cyan',
        borderWidth: 10,
        borderColor: 'white',
        position: 'absolute',
        bottom: 0,
        right: 0
    }
})
