import React from 'react'
import { StyleSheet, Text, useWindowDimensions } from 'react-native'
import { SECONDARY_COLOR } from '../commons/constants';


//Componente reutilizable para el titulo
//Recibe props para personalizar el titulo
interface Props {
    title: string;
}

export const TitleComponent = ({ title }: Props) => {
    const {height} = useWindowDimensions();

    return (
        <Text style={{
            ...styles.title,
            height: height * 0.12
            }}>
            {title}
        </Text>
    )
}

const styles = StyleSheet.create({
    title: {
        color: SECONDARY_COLOR,
        fontSize: 27,
        fontWeight: 'bold',
        paddingVertical: 30,
        paddingHorizontal: 30
    }

})
