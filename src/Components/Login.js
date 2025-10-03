import React from "react";

import { Text, TextInput, TouchableOpacity, View, StyleSheet, Image } from "react-native";

export default () => {
    return(
        <View style={styles.container}>        

            <View style={styles.logo}>
                <Image
                    source={require("../assets/Fberlinetta.png")}
                        style={styles.tamImg}/>
            </View>

            <View style={styles.card}>
                
                <Text style={styles.txt}>E-Mail</Text>
                
               <TextInput style={styles.input} placeholder="Ex: email@gmail.com"></TextInput>
                
                <Text style={styles.txt}>Senha</Text>
                
               <TextInput style={styles.input} placeholder="Ex: Abc@1234"></TextInput>               
                
                <View style={styles.crud}>
                
                <TouchableOpacity style={styles.btnEntrar}>
                    
                   <Text style={styles.txtBtn}>Entrar</Text> 

                </TouchableOpacity>
                
                <TouchableOpacity style={styles.btnSair}>
                    
                   <Text style={styles.txtBtn}>Sair</Text> 

                </TouchableOpacity>                
                    
                </View>

            </View>

            </View>

    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,      
        justifyContent: 'center',
        padding: 25,                 
        backgroundColor: 'darkred',
    },
    header:{
        backgroundColor: 'green',
        height: 55,
        padding: 10,
        justifyContent: 'center',
    },
    txtTitulo:{
        color: '#FFF',        
        fontWeight: '600',
        fontSize: 25,
    },    
    logo:{
        height: 250,
        width: 'auto',
        alignItems: 'center',
        justifyContent: 'center',
    },
    tamImg:{
        width: 350,
        height: 250,      
    },
    card:{
        backgroundColor: 'lightgray',
        height: 350,
        borderRadius: 25,
        boxShadow: '8px 8px 8px 6px rgba(0, 0, 0, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',   
        marginTop: 60,             
    },
    txt:{
        fontFamily: 'sans-serif',
        fontSize: 30,
        fontWeight: 'bold',
        color: '#000',
        alignSelf: 'flex-start',
        marginLeft: '25',
        marginTop: 8,        
    },
    input:{
        borderBlockColor: '#000',
        borderBottomWidth: 2,
        borderRadius: 8,
        width: 350,
        fontFamily: 'roboto',
        fontSize: 20,                      
    },
    crud:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',       
        height: 75,
        width: 350,
        marginTop: 30,        
    },
    btnEntrar:{
        backgroundColor: '#008C28',
        alignItems: 'center',
        justifyContent: 'center',
        width: 150,
        height: 50,
        borderRadius: 10,
        boxShadow: '2px 2px 5px 2px rgba(0, 0, 0, 0.3)',
    },
    btnSair:{
        backgroundColor: '#E40000',
        alignItems: 'center',
        justifyContent: 'center',
        width: 150,
        height: 50,
        borderRadius: 10,
        boxShadow: '2px 2px 5px 2px rgba(0, 0, 0, 0.3)',
    },
    txtBtn:{
        color: '#FFF',
        fontFamily: 'roboto',
        fontSize: 25,
        fontWeight: '500',
    },
})