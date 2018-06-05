import React, {Component}               from 'react';
import {View, Text, ActivityIndicator}  from 'react-native';
import {Button}                         from 'react-native-material-ui';
import Icon                             from 'react-native-vector-icons/MaterialIcons';
import {STYLES, MAGIC_RED_COLOR}        from '../../styles/Style'


export default class NavigationBar extends Component {
    render () {
        return (
        <View style={[STYLES.NAVIGATION_BAR, this.props.navBarStyle]}>
            <View style={{width: 60, flex: 1, justifyContent: 'center'}}>
            <Icon.Button 
                underlayColor="transparent"
                activeOpacity={1}
                name="menu"
                size={30} 
                color={this.props.hamburgerColor} 
                // style={{borderWidth: 1, borderColor: 'red'}}
                backgroundColor={'transparent'}
                onPress={this.props.onClickMethod} >
            </Icon.Button>
            </View>
        </View>
        );
    }
};