/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 * @flow
 */

import React, { Component } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  View,
  Alert,
  Dimensions,
} from 'react-native';
import Camera from 'react-native-camera';
import { ThemeProvider, Button } from 'react-native-material-ui';

var Props = {};
export default class App extends Component {
  render() {
    return (
        <ThemeProvider uiTheme={{}}>
        <Camera
            style = {styles.camera}
            ref={(cam) => { this.camera = cam; }}
            aspect= {Camera.constants.Aspect.fill}>
            <Button onPress={ () => {Alert.alert("asd");}} text=""  icon="camera" />
          </Camera>
        </ThemeProvider>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: Dimensions.get('window').height,
    width:  Dimensions.get('window').width,
  },
  welcome: {
    fontSize: 20,
    textAlign: 'center',
    margin: 10,
  },
  instructions: {
    textAlign: 'center',
    color: '#333333',
    marginBottom: 5,
  },
  camera: {
    flex:           1,
    width:          '100%',
    justifyContent: 'flex-end',
    alignItems:     'center',
},
});
