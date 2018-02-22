import React, {Component} from 'react';
import {StyleSheet} from 'react-native';
import {Button} from 'react-native-material-ui';


export default class CaptureButton extends Component {
    render () {
        return (
            <Button 
              primary text="" icon="camera" 
              onPress={this.props.onClickMethod} />
        );
    };
}
