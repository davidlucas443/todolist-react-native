import {StyleSheet} from "react-native";
import {theme} from '../style.js';

export const styles =  StyleSheet.create({
    modalBody: {
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: 25,
    },
    label: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 20,
    },
    input : {
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#ddd"
    },
    btnSave : {
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        marginTop: 10,

    },
    btnText :{
        color: '#fff',
        fontWeight: 'bold',

    },

    btnCancelar : {
        textAlign: 'center',
        margin20 : 10,
        color: "#f00",
    }

    




})
