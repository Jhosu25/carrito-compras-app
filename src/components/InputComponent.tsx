import React from 'react'
import { KeyboardTypeOptions, StyleSheet, TextInput } from 'react-native'
import { INPUT_COLOR } from '../commons/constants'

interface Props {
    placeholder: string;
    keyboardType: KeyboardTypeOptions;
}

export const InputComponent = ({placeholder, keyboardType}:Props) => {
    return (
        <TextInput
            placeholder={placeholder}
            keyboardType={keyboardType}
            style= {styles.inputText}
            ></TextInput>
    )
}

const styles=StyleSheet.create({
    inputText:{
        backgroundColor: INPUT_COLOR,
        paddingHorizontal: 20,
        borderRadius: 10
    }

})