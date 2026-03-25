import {View,Text,Image,Button,StyleSheet} from "react-native";
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
//import React from "react";


export default function Beautyclinic({navigation}){
    return(
        <View style={styles.container}>
            <Image source={require("../assets/Beauty-logo.png")} style={styles.img}/>
            <Text style={styles.title}>Beauty clinic</Text>
            <Button title="Tap" onPress={()=>navigation.navigate("Beauty")}/>
        </View>
    );
}
const styles=StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    img:{
        width: 200,
        height: 200,
        marginBottom: 20,
        borderRadius: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#7F2145',
        marginBottom: 30,
        textAlign: 'center',
    }
});