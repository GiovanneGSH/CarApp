import React from "react";

import { Text, StyleSheet, View, Image } from "react-native";

import Icon  from "react-native-vector-icons/FontAwesome";

export default () =>{
    return(
        <View style={styles.container}>

            <View style={styles.header}>

                <Icon name="arrow-left" size={40} color="#FFF" style={styles.icon}/>
                <Text style={styles.txtTitulo}>About Us</Text>
            </View>

            <View style={styles.card}>
            
            <Image
                source={require("../assets/Mustang.png")} style={styles.tamImg}/>
            </View>

            <View>
                <Text style={styles.txtSubtitulo}>About Us</Text>

                <Text style={styles.txtParagrafo}>Tired of the same old rental hassle? We get it. 
                    That's why we created DriveEase: your go-to app for super-simple, totally stress-free car rentals.
                    Forget the paperwork, the long lines, and the surprise fees. 
                    We bring you a massive selection of cars—from zippy little movers to spacious family rides—right to your fingertips. 
                    Book, unlock, and drive. It’s that easy.
                    Our mission? To make getting on the road the easiest part of your trip. 
                    Whether you're planning a road trip, need a weekend escape, or just want a cool ride for a day, DriveEase is here to get you there.
                </Text>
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
        tamImg:{
            height: 350,
            width: 350,
        }, 
        card:{
            backgroundColor: 'yellow',
            height: 350,
            width: 350,
        },
        txtSubtitulo:{
            color: '#FFF',
        },
        txtParagrafo:{
            color: '#FFF',
        },
    }
)