import React, {Component} from 'react';
import {View, Text, Image} from 'react-native';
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
                <Image
                    style={{}}
                    source={{uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg=='}}
                />
                <Text style={{flex:1}}>
                    {this.state["title"]}
                </Text>
            </View>
        );
    };
}