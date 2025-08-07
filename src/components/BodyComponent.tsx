import React, { ReactNode } from 'react'
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import { SECONDARY_COLOR } from '../commons/constants'

interface Props {
  children: ReactNode; //children permite recibir cualquier componente hijo (Text, Imagen)
}

export const BodyComponent = ({children}: Props) => {
  //hook useWindowDimension permite obtener el ancho y el alto de la pantalla
  const { height } = useWindowDimensions();

  return (
    <View style={{
      ...styles.container,
        height: height * 0.88
      }}>
        {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: SECONDARY_COLOR,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 40,
    paddingTop: 40
  }
})
