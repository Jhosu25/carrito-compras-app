import React from 'react'
import { KeyboardTypeOptions, StyleSheet, TextInput } from 'react-native'
import { INPUT_COLOR } from '../commons/constants'

interface Props {
    placeholder: string;
    keyboardType: KeyboardTypeOptions;
    changeForm:(propery: string, value: string) => void; //propiedad funcion
    property: string //propiedades del objeto del formulario
    isPassword?: boolean; //propiedad opcional 
}

export const InputComponent = ({placeholder, keyboardType, changeForm, property, isPassword}:Props) => {
    return (
        <TextInput
            placeholder={placeholder}
            keyboardType={keyboardType}
            onChangeText={(value)=>changeForm(property, value)}
            secureTextEntry={isPassword}
            style= {styles.inputText}
            ></TextInput>
    )
}

const styles=StyleSheet.create({
    inputText:{
        backgroundColor: INPUT_COLOR,
        paddingHorizontal: 20,
        borderRadius: 10,
        marginVertical:7
    }

})