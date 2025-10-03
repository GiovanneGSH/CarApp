import React from "react";

import { Text, View, Image, StyleSheet, ActivityIndicator } from "react-native";


export default () => {
    return(
        <View style={styles.container}>

            <Text style={styles.titulo}>CAR APP</Text>

             <Image
            source={require("../assets/mercedes230.png")}
             style={styles.tamImg}/>

             <ActivityIndicator size={100} color={'white'}/>
             
        </View>
    )
}

const styles = StyleSheet.create({
    container:{    
        flex:1,    
        alignItems: 'center',  
        justifyContent: 'center',      
        backgroundColor: 'darkred'
    }, 
    titulo:{
        fontFamily: 'sans-serif',
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 75,
    },
    tamImg: {
        height: 275,
        width: 275,        
    }
})