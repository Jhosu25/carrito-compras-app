import React, { useState } from 'react'
import { Alert, StatusBar, Text, View } from 'react-native'
import { TitleComponent } from '../components/TitleComponent'
import { PRIMARY_COLOR } from '../commons/constants';
import { BodyComponent } from '../components/BodyComponent'
import { styles } from '../theme/appTheme'
import { InputComponent } from '../components/InputComponent'
import { ButtonComponent } from '../components/ButtonComponent'
import Icon from 'react-native-vector-icons/MaterialIcons';

interface FormLogin {
    username: string;
    password: string;
}

export const LoginScreen = () => {
    //hook useState manejar el estado del formulario
    const [formLogin,setFormLogin] = useState<FormLogin>({
        username:'',
        password:''
    });

    //hook useState manejar el estado de la visibilidad de la contraseña
    const [hiddenPassword, setHiddenPassword] = useState<boolean>(true);

    //función para actualizar el estado del formulario
    const changeForm = (property: string, value: string): void => {
        //console.log(property + ":" + value);
        setFormLogin({...formLogin, [property]: value});
        
    }

    //funcion iniciar sesion
    const handleLogin = (): void => {
        if(formLogin.username == '' || formLogin.password == ''){
            Alert.alert('Error', 'Por favor, complete todos los campos')
            return;
        }
        console.log(formLogin);
    }

    return (
        <View>
            <StatusBar backgroundColor={PRIMARY_COLOR}></StatusBar>
            <TitleComponent title='Iniciar Sesion'></TitleComponent>
            <BodyComponent>
                <Text style={styles.titleWelcome}>Bienvenido de nuevo!</Text>
                <Text style={styles.textDescription}>Realiza tus compras de manera segura y rápida</Text>
                <View style={styles.containerForm}>
                    <InputComponent placeholder='Usuario' keyboardType='default' changeForm={changeForm} 
                    property='username'
                    ></InputComponent>
                    <InputComponent placeholder='Contraseña' keyboardType='default'
                    changeForm={changeForm} property='password' isPassword={hiddenPassword}
                    ></InputComponent>
                    <Icon name={hiddenPassword ? 'visibility' : 'visibility-off' }
                    size={20} 
                    color={PRIMARY_COLOR}
                    style={styles.icon}
                    onPress={() => setHiddenPassword(!hiddenPassword)}
                    ></Icon>
                </View>
                <ButtonComponent textButton='iniciar' onPress={handleLogin}></ButtonComponent>
            </BodyComponent>
        </View>
    )
}
