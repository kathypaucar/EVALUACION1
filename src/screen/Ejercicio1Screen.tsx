import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'



export const Ejercicio1Screen = () => {
    const [pares, setPares] = useState<number[]>([])
const [impares, setImpares] = useState<number[]>([])

const generation = () => {
    const ListaNumeros = [1,2,3,4,5,6,7,8,9,10,11,12,13,14];
    const par: number[] = [];
    const impar: number[] = [];


    ListaNumeros.forEach((numero) => {
        if(numero % 2 === 0){
          par.push(numero) 
        }else{
            impar.push(numero)
        }
    })

    setPares(par)
    setImpares(impar)

}

  return (
    <View style={style.container}>
        <Text style={style.title}>Bienvenido</Text>
        <Text style={style.description}>Vector: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14</Text>
        <TouchableOpacity onPress={generation} style={style.button}>
            <Text style={style.textButton}>CLASIFICAR</Text>
        </TouchableOpacity>
        <View style={style.containerResult}>
            <View>
                <Text style={style.textResult}>
                    Pares: {
                        pares.map((numero: number) => {
                            return (
                                <Text>
                                    {numero},
                                </Text>
                            )
                        })
                    }
                </Text>
            </View>
             <View>
                <Text style={style.textResult}>
                    Impares: {
                        impares.map((numero: number) => {
                            return (
                                <Text>
                                    {numero},
                                </Text>
                            )
                        })
                    }
                </Text>
            </View>
        </View>
    </View>
  )
}

const style = StyleSheet.create({
    container: {
        display:'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 16,
        alignItems: 'center',
        gap: 10
    },
    title: {
        fontSize: 40,
        color: 'blue'
    },
    description: {
        fontWeight: 'bold'
    },
    button: {
        backgroundColor: 'blue',
        width: '50%',
        padding: 10,
        textAlign: 'center'
    },
    textButton: {
        color: 'white',
        textAlign: 'center'
    },
    containerResult: {
        display: 'flex',
        flexDirection: 'row',
        gap: 16,
    },
    textResult: {
        fontWeight: 'bold'
    }
})