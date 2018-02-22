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
import { ThemeProvider, Button } from 'react-native-material-ui';
import Camera from 'react-native-camera';
import ImagePicker from 'react-native-image-crop-picker';
import CaptureButton from './CaptureButton'

var Props = {};
const ACTION = {
  CAMERA: 1,
  BEFORE_SEND: 2,
  ERROR: 6,
  NONE: 42,
};
export default class App extends Component {
  constructor() {
    super();
    this.state = {
      action: ACTION.CAMERA,
      imagePath: '',
    };
  }

  handleError = (error) => {
    console.log(error);
    this.setState({action: ACTION.ERROR});
  }

  capture = () => {
    this.camera.capture()
      .then((data) => {        
        this.setState({imagePath: data.path, action: ACTION.NONE});
        this.forceUpdate();
        ImagePicker.openCropper({
          path:   this.state.imagePath,
          width:  224,
          height: 224,
          cropperToolbarTitle: 'Edit Your Fridge', 
          showCropGuidelines: false,
          freeStyleCropEnabled: true,
          hideBottomControls: true,
          enableRotationGesture: true,
        })
        .then((data) => {
          this.setState({
            imagePath: data.path,
            action: ACTION.BEFORE_SEND,
          });
        })
        .catch(err => {
          this.setState({action: ACTION.CAMERA});
        });
      
      })
      .catch((err) => { this.handleError(err)});
  }

  getComponent = () => {
    switch (this.state.action) {
      case ACTION.CAMERA:
        return (
          <Camera
            ref={(camera) => { this.camera = camera; }}
            style = {styles.cameraView}
            aspect= {Camera.constants.Aspect.fill}>
            <CaptureButton onClickMethod={this.capture} />
          </Camera>
        );
      
      case ACTION.NONE:
        return (null);
      
      case ACTION.BEFORE_SEND:
        return (
          <PicturePreview />
        );

      case ACTION.ERROR:
        return (<Text style={{color: 'gray'}}>Something went wrong. Please restart the app.</Text>);
    }
  }

  render() {
    return (
      <ThemeProvider uiTheme={{}}>
        <View style={styles.container}>
          {this.getComponent()}
        </View>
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
  cameraView: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
});
