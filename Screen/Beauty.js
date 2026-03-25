import {View,Image,Text,TextInput,Button,StyleSheet} from "react-native";
import { StatusBar } from 'expo-status-bar';


export default function Beauty(){
    return (
        <View style={styles.container}>
        <TextInput
            style={styles.searchInput}
            placeholder="Search"/>
        
        <View style={styles.buttonRow}>
            <Button title="Serum"></Button>
            <Button title="Face Wash"></Button>
            <Button title="Beauty cream"></Button>
        </View>

        <View style={styles.imageContainer}>
            <View style={styles.row}>
                <Image source={require("../assets/img1.jpg.jpeg")} style={styles.img}/>
                <Image source={require("../assets/img2.jpg.jpeg")} style={styles.img}
                />
            </View>
            <View style={styles.row}>
                <Image source={require("../assets/img3.jpg.jpeg")} style={styles.img}/>
                <Image source={require("../assets/img4.jpg.jpeg")} style={styles.img}/>
            </View>
        </View>

        <View style={styles.orderButton}>
            <Button title="Order now"/>
        </View>

        </View>
        
    );

}
const styles=StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
    },
    searchInput: {
        height: 40,
        borderColor: '#7F2145',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 20,
        fontSize: 16,
        color: '#7F2145',
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    row:{
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    img:{
        width: 150,
        height: 150,
        borderRadius: 5,
    },
    orderButton: {
        marginTop: 20,
        paddingHorizontal: 20,
    }
});