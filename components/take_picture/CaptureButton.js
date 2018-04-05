import React, {Component}           from 'react';
import {View}                       from 'react-native';
import {Button}                     from 'react-native-material-ui';
import Icon                         from 'react-native-vector-icons/MaterialIcons';
import {STYLES, 
    CAPTURE_BUTTON_COLOR,
    MAGIC_BLACK_OVERLAY}            from '../../styles/Style';

export default class CaptureButton extends Component {
    render () {
        return (
            <View style={{flex: 1, width: '100%', flexDirection: 'row', position: 'absolute', bottom: 0, backgroundColor: MAGIC_BLACK_OVERLAY, justifyContent: 'center'}}>
                <Icon.Button
                    underlayColor="transparent"
                    activeOpacity={1}
                    name="camera"
                    size={40} 
                    color={CAPTURE_BUTTON_COLOR} 
                    backgroundColor={'transparent'}
                    fontWeight={'bold'}
                    style={{left: 5}}
                    onPress={this.props.onClickMethod} >
                </Icon.Button>
            </View>
        );
    };
}
