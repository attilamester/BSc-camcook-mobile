import React, {Component} from 'react';
import {View} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'

export default class CaptureButton extends Component {
    render () {
        return (
            <View style={{flex: 1, flexDirection: 'row', position: 'absolute', bottom: 0}}>
            <Button primary style={{container: STYLES.BUTTON_CONTAINER, text: {color: 'white'}}}
              text="" icon="camera" onPress={this.props.onClickMethod} />
            </View>
        );
    };
}
