import React, {Component}               from 'react';
import {View, Text, ActivityIndicator}  from 'react-native';
import {STYLES}                         from '../../styles/Style'


export default class Loading extends Component {
    render () {
        return (
            <View style={[STYLES.CONTAINER, {position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.3)', zIndex: 200}]}>
                <ActivityIndicator size="large" color="white" />
            </View>
        );
    }
};