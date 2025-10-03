import React from "react";

import { Text, View, StyleSheet, Image, TouchableOpacity } from "react-native";

import  Icon  from "react-native-vector-icons/FontAwesome";


export default () => {
    return(
        <View style={styles.container}>

            <View style={styles.header}>
                <Icon name="bars" size={40} color="#FFF" style={styles.icon}/>                
                
                <Text style={styles.txtTitulo}>CAR APP</Text>
                
            </View>               

            <View style={styles.main}>


                <View style={styles.colunaA}>                

                <TouchableOpacity style={styles.card}>
                    <Image
                        source={require("../assets/Fberlinetta.png")}
                        style={styles.tamImg}/>

                        <Text style={styles.txtCard}>Ferrari Berlinetta</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card}>
                    <Image
                        source={require("../assets/FordGt.png")}
                        style={styles.tamImg}/>

                        <Text style={styles.txtCard}>Ford GT</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card}>
                    <Image
                        source={require("../assets/Miura.png")}
                        style={styles.tamImg}/>

                        <Text style={styles.txtCard}>Lamborghini Miura SV</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card}>
                    <Image
                        source={require("../assets/lincolncontinental.png")}
                        style={styles.tamImg}/>

                        <Text style={styles.txtCard}>Lincoln Continental</Text>
                </TouchableOpacity>

                </View>

                <View style={styles.colunaB}>

                <TouchableOpacity style={styles.card}>
                    <Image
                        source={require("../assets/Mustang.png")}
                        style={styles.tamImg}/>

                        <Text style={styles.txtCard}>Ford Mustang</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card}>
                    <Image
                        source={require("../assets/Lotus.png")}
                        style={styles.tamImg}/>

                        <Text style={styles.txtCard}>Lotus Type 49</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card}>
                    <Image
                        source={require("../assets/mercedes230.png")}
                        style={styles.tamImg}/>

                        <Text style={styles.txtCard}>Mercedes-Benz 230 SL</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card}>

                        <Icon name="info" size={135} color="#FFF" style={styles.info}/>                     

                        <Text style={styles.txtCard}>About Us</Text>
                </TouchableOpacity>

                </View>

            </View>


        </View>
    )
}

const styles = StyleSheet.create(
    {
        container: {
            flex: 1,   
            alignItems: 'center',                 
            backgroundColor: 'green',
        },
        header:{
            backgroundColor: '#E40000',
            height: 70,
            width: 450,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',                       
        },        
        txtTitulo:{
            color:'#FFF',
            fontWeight: '600',
            fontSize: 45,  
            marginRight: 132,      
        },
        icon:{            
            marginLeft: 15,
            marginRight: 15,                                                                        
        },
        main:{
            flex:1,
            flexDirection: 'row',
            width: 450,
            padding: 10,
            height: 'auto', 
            alignItems: 'center',
            justifyContent: 'space-between',                       
            backgroundColor: 'lightgray',                                
        },
        colunaA:{            
            justifyContent: 'center',                                 
            width: 200,
            height: 700,            
        },
        colunaB:{            
            justifyContent: 'center',
            width: 200,
            height: 700,
        },
        card:{
            height: 180,
            width: 190,
            backgroundColor: '#E40000',
            borderRadius: 10,  
            boxShadow: '2px 2px 5px 2px rgba(0, 0, 0, 0.3)',
            alignSelf: 'center', 
            marginTop: 20,                          
        },        
        tamImg:{
            width: 'auto',
            height: 150,
        },      
        txtCard:{
            color: '#FFF',
            fontWeight: '600',
            alignSelf: 'center',
        },
        info:{
            alignSelf: 'center',  
            padding: 5,        
        }
    }
)