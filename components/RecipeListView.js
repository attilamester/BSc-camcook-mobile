import React, {Component} from 'react';
import {View, Text} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'

export default class RecipeListView extends Component {
    render () {
        return (
            <View style={STYLES.CONTAINER}>
                <Text>
                    Na
                    {JSON.stringify(this.props.recipes[0])}
                </Text>
            </View>
        );
    };
}
