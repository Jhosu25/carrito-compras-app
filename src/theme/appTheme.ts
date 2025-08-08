import { StyleSheet } from "react-native";
import { PRIMARY_COLOR } from "../commons/constants";

export const styles = StyleSheet.create({
    titleWelcome:{
        fontSize: 18,
        fontWeight: 'bold',
        color: PRIMARY_COLOR
    },
    textDescription:{
        fontSize: 15,
        paddingVertical: 10
    },
    containerForm:{
        marginVertical: 10
    },
    icon:{
        position: 'absolute',
        bottom:10,
        right:10
    }
})