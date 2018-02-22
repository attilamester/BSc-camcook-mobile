import React, {Component} from 'react';
import {View, Text} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'

export default class Results extends Component {
    render () {
        return (
            <View style={STYLES.CONTAINER}>
                <Text>
                    {JSON.stringify(this.props.data)}
                </Text>
            </View>
        );
    };
}
