import React, {Component} from 'react';
import {View, Text, FlatList, Image} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'

export default class SegmentationPreview extends Component {
    constructor(props) {
        super(props);
    }
    render () {
        return (
            <View style={STYLES.CONTAINER}>
            <Text>This is the preview
                </Text>
                </View>
        );
    };
}
 // <Image style={{
            //     // width: 100, 
            //     // height: 100, 
            //     // resizeMode: Image.resizeMode.contain, 
            //     // borderWidth: 1, 
            //     // borderColor: 'red'
            //     flex: 1,
            //     alignSelf: 'stretch'
            //     }} 
            //     source={{uri: 'data:image/png;base64,' + this.state.base64_segmented_img}}/>
            // // This works
            // // <Image source={{uri: 'https://facebook.github.io/react/logo-og.png'}}
            // //      style={{flex: 1,
            // //         alignSelf: 'stretch'}} />
