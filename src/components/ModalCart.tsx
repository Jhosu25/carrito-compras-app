import React from 'react'
import { Modal, Text, useWindowDimensions, View } from 'react-native'
import { styles } from '../theme/appTheme'
import { Icon } from 'react-native-vector-icons/MaterialIcons';

interface Props {
    visible: boolean;
    setShowModal: () => void;
}

export const ModalCart = ({visible}:Props) => {
    const {width} = useWindowDimensions();
    return (
        <Modal visible={true} animationType='fade' transparent={true}>
            <View style={styles.containerModal}>
                <View style={{
                    ...styles.modal,
                    width: width * 0.80
                }}>
                    <View>

                    </View>
                    <Text>Modal Carrito</Text>
                </View>
            </View>
        </Modal>
    )
}


