import React, {Component}               from 'react';
import {View, Text, FlatList, Image}    from 'react-native';
import {Button}                         from 'react-native-material-ui';
import Icon                             from 'react-native-vector-icons/MaterialIcons';
import {ResolveLanguage}                from '../../util/Util'
import {STYLES}                         from '../../styles/Style'

var LANG;

export default class SegmentationPreview extends Component {
    constructor(props) {
        super(props);

        LANG = ResolveLanguage(this.props.lang);
        
        this.state = {
            "base64_segmented_img": this.props.base64_segmented_img,
            "detected_objects": this.props.detected_objects.map(item => LANG["ingredients"][item]).join(", "),
            "recipe_no": this.props.recipe_no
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
                    <Text style={STYLES.PREVIEW_BOTTOM_TEXT}>
                        {LANG.segmentationResult.message}
                    </Text>
                    
                    <View style={{flexDirection: 'row', justifyContent:'flex-start', alignItems: 'flex-start'}}>
                        <Icon name="chevron-right" size={28} style={STYLES.PREVIEW_BOTTOM_TEXT} />
                        <Text style={[STYLES.PREVIEW_BOTTOM_TEXT, {fontSize: 20, fontFamily: 'sans'}]}>
                            {LANG.segmentationResult.detected}
                        </Text>
                        <Text style={[STYLES.PREVIEW_BOTTOM_TEXT, {fontSize: 20, fontFamily: 'sans', flex:1, flexWrap: "wrap"}]}>
                            {this.state.detected_objects}
                        </Text>
                    </View>
                    <View style={{flexDirection: 'row', justifyContent:'flex-start', alignItems: 'flex-start'}}>
                        <Icon name="chevron-right" size={28} style={STYLES.PREVIEW_BOTTOM_TEXT} />
                        <Text style={[STYLES.PREVIEW_BOTTOM_TEXT, {fontSize: 20, fontFamily: 'sans'}]}>
                            {LANG.segmentationResult.recipe_no}
                        </Text>
                        <Text style={[STYLES.PREVIEW_BOTTOM_TEXT, {fontSize: 20, fontFamily: 'sans', flex:1, flexWrap: "wrap"}]}>
                            {this.state.recipe_no}
                        </Text>
                    </View>

                </View>
            </View>
        );
    };
}
