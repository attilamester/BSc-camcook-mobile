import React, {Component} from 'react';
import {View, Text} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'

export default class RecipeView extends Component {
    constructor(props) {
        super(props);
        this.state = this.props.data;
    }

    render () {
        return (
            <View style={STYLES.CONTAINER}>
                <Text style={{flex:1}}>
                    {this.state["title"]}
                </Text>
            </View>
        );
    };
}