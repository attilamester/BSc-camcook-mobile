import React, {Component} from 'react';
import {View, Text, FlatList, Image} from 'react-native';
import {Button} from 'react-native-material-ui';
// import Icon from 'react-native-vector-icons/FontAwesome';
import STYLES from '../styles/Style'

export default class SegmentationPreview extends Component {
    constructor(props) {
        super(props);

        this.state = {
            'base64_segmented_img': this.props.base64_segmented_img
        }
    }
    render () {
        return (
            <View style={STYLES.CONTAINER}>
                <Image style={{
                        // width: 100, 
                        // height: 200, 
                        // resizeMode: Image.resizeMode.contain, 
                        // borderWidth: 1, 
                        // borderColor: 'red'
                        flex: 1,
                        alignSelf: 'stretch'
                    }} 
                    source={{uri: 'data:image/png;base64,' + this.state.base64_segmented_img}}/>
                
                <View style={STYLES.PREVIEW_BOTTOM_TEXT_CONTAINER}>
                    <Text style={STYLES.PREVIEW_BOTTOM_TEXT}>Swipe right to see suggested recipes</Text>
                    {/* <Icon name="rocket" size={30} color="#900" /> */}
                </View>
            </View>
        );
    };
}
