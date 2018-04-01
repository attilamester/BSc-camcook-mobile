import React, {Component}               from 'react';
import {View, Text, ActivityIndicator}  from 'react-native';
import {STYLES}                         from '../../styles/Style'


export default class Loading extends Component {
    render () {
        return (
            <View style={[STYLES.CONTAINER, {position: 'absolute', backgroundColor: 'rgba(0, 0, 0, 0.3)'}]}>
                <ActivityIndicator size="large" color="white" />
            </View>
        );
    }
};