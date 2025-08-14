import React, { useState } from 'react';
import { Alert, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { TitleComponent } from '../components/TitleComponent';
import { PRIMARY_COLOR } from '../commons/constants';
import { BodyComponent } from '../components/BodyComponent';
import { styles } from '../theme/appTheme';
import { InputComponent } from '../components/InputComponent';
import { ButtonComponent } from '../components/ButtonComponent';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { User } from '../navigator/StackNavigator';

//interface para las propiedades
interface Props {
    users: User[];  //arreglos con la lista de usuarios
}


//interface para definir el objeto del formulario
interface FormLogin {
    username: string;
    password: string;
}

export const LoginScreen = ({ users }: Props) => {
    //hook useState manejar el estado del formulario
    const [formLogin, setFormLogin] = useState<FormLogin>({
        username: '',
        password: ''
    });

    //hook useState manejar el estado de la visibilidad de la contraseña
    const [hiddenPassword, setHiddenPassword] = useState<boolean>(true);

    //hook useNavigation permite navegar entre pantallas
    const navigation = useNavigation();

    //función para actualizar el estado del formulario
    const changeForm = (property: string, value: string): void => {
        //username, vflores
        //console.log(property + ":" + value);
        //actualizar el estado del formulario
        setFormLogin({ ...formLogin, [property]: value });
    }

    //función para verificar si el usuario y contraseña existe
    const verifyUser = (): User | undefined => {
        const existUser = users.find(user => user.username == formLogin.username && user.password == formLogin.password);
        return existUser;
    }

    //función para iniciar sesión
    const handleLogin = (): void => {
        if (formLogin.username == '' || formLogin.password == '') {
            Alert.alert('Error', 'Por favor, complete todos los campos');
            return;
        }

        //Validar que exista el usuario y contraseña
        if (!verifyUser()) {
            Alert.alert('Error', 'Usuario y/o contraseña incorrectos');
            return;
        }
        //console.log(formLogin);
        navigation.dispatch(CommonActions.navigate({ name: 'Home' }))
    }

    return (
        <View>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <TitleComponent title='Iniciar Sesión' />
            <BodyComponent>
                <Text style={styles.titleWelcome}>Bienvenido de nuevo!</Text>
                <Text style={styles.textDescription}>
                    Realiza tus compras de manera segura y rápida
                </Text>
                <View style={styles.containerForm}>
                    <InputComponent placeholder='Usuario'
                        keyboardType='default'
                        changeForm={changeForm}
                        property='username' />
                    <InputComponent placeholder='Contraseña'
                        keyboardType='default'
                        changeForm={changeForm}
                        property='password'
                        isPassword={hiddenPassword} />
                    <Icon name={hiddenPassword ? 'visibility' : 'visibility-off'}
                        size={20}
                        color={PRIMARY_COLOR}
                        style={styles.icon}
                        onPress={() => setHiddenPassword(!hiddenPassword)} />
                </View>
                <ButtonComponent textButton='Iniciar' onPress={handleLogin} />
                <TouchableOpacity
                    onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Register' }))}>
                    <Text style={styles.textRedirect}>
                        No tienes una cuenta? Regístrate ahora
                    </Text>
                </TouchableOpacity>
            </BodyComponent>
        </View>
    )
}