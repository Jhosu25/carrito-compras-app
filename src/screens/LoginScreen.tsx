import React from 'react'
import { StatusBar, Text, View } from 'react-native'
import { TitleComponent } from '../components/TitleComponent'
import { PRIMARY_COLOR } from '../commons/constants'
import { BodyComponent } from '../components/BodyComponent'
import { styles } from '../theme/appTheme'
import { InputComponent } from '../components/InputComponent'

export const LoginScreen = () => {
    return (
        <View>
            <StatusBar backgroundColor={PRIMARY_COLOR}></StatusBar>
            <TitleComponent title='Iniciar Sesion'></TitleComponent>
            <BodyComponent>
                <Text style={styles.titleWelcome}>Bienvenido de nuevo!</Text>
                <Text style={styles.textDescription}>Realiza tus compras de manera segura y rápida</Text>
                <InputComponent placeholder='Usuario' keyboardType='default'></InputComponent>
                <InputComponent placeholder='Contraseña' keyboardType='numeric'></InputComponent>
            </BodyComponent>
        </View>
    )
}
