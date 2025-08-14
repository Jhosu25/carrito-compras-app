import { Button, StyleSheet } from "react-native";
import { PRIMARY_COLOR, SECONDARY_COLOR, TERTIARY_COLOR } from "../commons/constants";

export const styles = StyleSheet.create({
    titleWelcome: {
        fontSize: 17,
        fontWeight: 'bold',
        color: PRIMARY_COLOR
    },
    textDescription: {
        fontSize: 15,
        paddingVertical: 10
    },
    containerForm: {
        marginVertical: 10
    },
    icon: {
        position: 'absolute',
        bottom: 15,
        right: 10
    },
    textRedirect: {
        fontSize: 15,
        fontWeight: 'bold',
        color: PRIMARY_COLOR,
        textAlign: 'center',
        marginTop: 25
    },
    containerModal: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',

    },
    modal: {
        padding: 15,
        backgroundColor: SECONDARY_COLOR,  //blanco
        borderRadius: 10
    },
    headerModal: {
        flexDirection: 'row',
        borderBottomColor: '#ccc',
        borderBottomWidth: 1,
        padding: 10
    },
    containerIconModal: {
        flex:1,
        alignItems: 'flex-end'
    },
    tittleModal:{
        fontSize: 20,
        fontWeight: 'bold',
        color: PRIMARY_COLOR
    },
    imageModal: {
        width: 200,
        height: 200
    },
    containerQuantity: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttonQuantity:{
        height: 50,
        width: 50,
        backgroundColor: PRIMARY_COLOR,
        justifyContent: 'center',
        alignItems: 'center',
        margin:15,
        borderRadius: 25
    },
    buttonQuantityText:{
        color: SECONDARY_COLOR,
        fontSize: 20,
        fontWeight: 'bold'
    },
    textQuantity:{
        fontSize: 20,
        fontWeight: 'bold'
    },
    buttonAddCart: {
        backgroundColor: TERTIARY_COLOR,
        marginTop: 15,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 5
    },
    buttonAddCartText:{
        color: SECONDARY_COLOR,
        fontWeight: 'bold'
    },
    textStock:{
        fontSize: 18,
        color: '#992E2E',
        textAlign: 'center',
        fontWeight: 'bold',
        marginTop: 5
    }

})