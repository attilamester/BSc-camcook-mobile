import React, {Component} from 'react';
import {View, Text, Image} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'

export default class RecipeView extends Component {
    constructor(props) {
        super(props);
        this.state = this.props.data;
    }

    componentDidMount = () => {
        // this.setState({error: 'could not load img'});
    }

    render () {
        return (
            <View style={STYLES.CONTAINER}>
                <Image
                    // resizeMethod="resize"
                    onError={(er) => { console.log("Edd:");console.log(er); console.log("END"); }}
                    style={{
                        flex: 1,
                        alignSelf: 'stretch'
                    }}
                    source={{uri: 
                        this.state["img_src"]
                    }}
                />
                
                <Text style={{flex:1}}>
                    {this.state["title"]}
                    {this.state["img_src"]}
                </Text>
            </View>
        );
    };
}