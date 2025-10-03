/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Splash from './Components/Splash';
import Login from './Components/Login';
import Menu from './Components/Menu';
import AboutUs from './Components/AboutUs';


function App() {

  return (
    <SafeAreaView style={styles.container}>
      
    {/* <Splash/> */}
    {/* <Login/> */}
    {/* <Menu/> */}

    <AboutUs/>


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
