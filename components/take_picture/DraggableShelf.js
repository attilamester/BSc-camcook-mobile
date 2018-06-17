import React, {Component}   from 'react';
import {View, Image,
    TouchableOpacity,
    PanResponder,
    Dimensions,
    Animated}               from 'react-native';
import {Button, Icon}       from 'react-native-material-ui';
import I18n                 from '../../util/i18n/i18n';
import {STYLES,
    STYLE_CONSTANTS}        from '../../styles/Style'

let padding = 30;
let hLineHeight = 5;
let hLineColor = 'white';
let vLineColor = 'white';//STYLE_CONSTANTS.MAGIC_RED_COLOR;
let vLineWidth = 5;
let vLineHeight = 10;
let touchableHeight = 2 * padding + hLineHeight;
let vLineTopOffset = (touchableHeight - vLineHeight) / 2;

let shelfHeight = (2 * padding + hLineHeight);

export default class DraggableShelf extends Component {

    constructor(props) {
        super(props)
        
        let n = this.props.n;
        let index = this.props.index;

        this.shelvesDistance = 
            (STYLE_CONSTANTS.WINDOW.HEIGHT 
                - 2 * STYLE_CONSTANTS.NAV_HEIGHT
                - n * shelfHeight) /
            (n + 1);
        
        let offset = STYLE_CONSTANTS.NAV_HEIGHT 
            + (index+1) * this.shelvesDistance 
            + index * shelfHeight;

        // console.log("Window height:" + STYLE_CONSTANTS.WINDOW.HEIGHT);
        // console.log("Shelf dist:" + this.shelvesDistance)
        // console.log("Shelf top offset:" + offset);
        
        this.state = {
            n: n,
            index: index,
            pan: new Animated.ValueXY({x: 0, y:offset})
        };
        
        // At start, relative to root top
        this.shelfOffset = offset;

        // This will be used to calculate the offset_y of the shelf
        this.touch_start_offset_y = 0.0;
    }

    //  ===================
    //  PanResponder system events
    //  ===================
    componentWillMount() {
        this._panResponder = PanResponder.create({
            onMoveShouldSetResponderCapture: () => true,
            onMoveShouldSetPanResponderCapture: () => true,
      
            onPanResponderGrant: (e, gestureState) => {
                this.state.pan.setOffset({x: this.state.pan.x._value, y: this.state.pan.y._value});
                this.state.pan.setValue({x: 0, y: 0});

                this.touch_start_offset_y = e.nativeEvent.pageY;
            },

            onPanResponderMove: (evt, gestureState) => {
                let movement_dy = evt.nativeEvent.pageY - this.touch_start_offset_y;
        
                if (!this.isValidTopOffset(this.shelfOffset + movement_dy)) {
                    evt.preventDefault();
                    return;
                }

                Animated.event([
                    null, {dy: this.state.pan.y},
                ])(evt, gestureState);

                this.shelfOffset += movement_dy;
                this.touch_start_offset_y = evt.nativeEvent.pageY;
            },
      
            onPanResponderRelease: (evt, {vx, vy}) => {
                this.state.pan.flattenOffset();
                // console.log("--offset: " + this.state.pan.y._value)
            }
        });
    }

    isValidTopOffset = (offset) => {
        if (offset <= STYLE_CONSTANTS.NAV_HEIGHT) {
            return false;
        }

        if (offset + shelfHeight + 10 >= STYLE_CONSTANTS.WINDOW.HEIGHT - STYLE_CONSTANTS.NAV_HEIGHT) {
            return false;
        }
        return true;
    }

    render () {

        let [translateX, translateY] = [this.state.pan.x, this.state.pan.y];
        let imageStyle = {transform: [{translateX}, {translateY}]};
        
        return (
            <Animated.View style={[{
                position: 'absolute',
                height: touchableHeight, width: '90%',
                // top: this.shelfOffset
            }, imageStyle]}
            onPressIn={(e) => {this.onPressInShelf(e, this.state.index)}}
            onPressOut={(e) => {this.onPressOutShelf(e, this.state.index)}}
            {...this._panResponder.panHandlers}
            >                
                {this._renderShelfPadding(padding)}

                {this._renderShelfHL(hLineHeight, hLineColor)}
                {this._renderShelfMargin(vLineHeight, vLineWidth, vLineColor, {left: 0}, vLineTopOffset)}
                {this._renderShelfMargin(vLineHeight, vLineWidth, vLineColor, {right: 0}, vLineTopOffset)}
                
                {this._renderShelfPadding(padding)}
            </Animated.View>
        );
    }

    _renderShelfPadding = (height) => (
        <View style={{height:height, width: '100%'}}></View>
    )

    _renderShelfHL = (height, color) => (
        <View style={{
            height:height, width: '100%',
            backgroundColor: color
        }}></View>
    )

    _renderShelfMargin = (height, width, color, posStyle, offset) => (
        <View style={[{position: 'absolute', top: offset, height:height, width:width, backgroundColor:color}, posStyle]}></View>
    )

    getOffset = () => {
        return this.shelfOffset;
    }
}
