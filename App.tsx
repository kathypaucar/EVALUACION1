import React from 'react'
import { Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ejercicio1Screen } from './src/screen/Ejercicio1Screen';
//import { Pantalla1Screen } from './src/screen/Pantalla1Screen';
//import { Pantalla2Screen } from './src/screen/Pantalla2Screen';
import { Pantalla3Screen } from './src/screen/Pantalla3Screen';
//import { Pantalla4Screen } from './src/screen/Pantalla4Screen';
//import { Pantalla5Screen } from './src/screen/Pantalla5Screen';
//import { Pantalla6Screen } from './src/screen/Pantalla6Screen';
//import { Pantalla7Screen } from './src/screen/Pantalla7Screen';
//import { Pantalla8Screen } from './src/screen/Pantalla8Screen';
//import { Pantalla9Screen } from './src/screen/Pantalla9Screen';


export const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* <Ejercicio1Screen/> */}
      {/* <Pantalla1Screen/> */}
      {/* <Pantalla2Screen /> */}
      <Pantalla3Screen />
      {/* <Pantalla4Screen /> */}
      {/* <Pantalla5Screen /> */}
      {/* <Pantalla6Screen /> */}
      {/* <Pantalla7Screen /> */}
      {/* <Pantalla8Screen /> */}
      {/* <Pantalla9Screen /> */}
    </SafeAreaView>
  )
}

export default App;