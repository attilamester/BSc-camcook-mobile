import React, {Component}           from 'react';
import {View}                       from 'react-native';
import {Button}                     from 'react-native-material-ui';
import Icon                         from 'react-native-vector-icons/MaterialIcons';
import {STYLES, 
    STYLE_CONSTANTS}                from '../../styles/Style';

export default class CaptureButton extends Component {
    render () {
        return (
            <View style={{flex: 1, 
                height: STYLE_CONSTANTS.NAV_HEIGHT, 
                width: '100%', 
                flexDirection: 'row', 
                justifyContent: 'center', 
                alignItems: 'center',
                position: 'absolute', bottom: 0, 
                backgroundColor: STYLE_CONSTANTS.MAGIC_BLACK_OVERLAY}}>
                <Icon.Button
                    underlayColor="transparent"
                    activeOpacity={1}
                    name="camera"
                    size={30} 
                    color={STYLE_CONSTANTS.CAPTURE_BUTTON_COLOR} 
                    backgroundColor={'transparent'}
                    fontWeight={'bold'}
                    style={{left: 5}}
                    onPress={this.props.onClickMethod} >
                </Icon.Button>
            </View>
        );
    };
}
