import React, {Component}   from 'react';
import {View, Image,
    TouchableOpacity,
    PanResponder,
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
let vLineHeight = 15;
let touchableHeight = 2 * padding + hLineHeight;
let vLineTopOffset = (touchableHeight - vLineHeight) / 2;

export default class ShelfDraggable extends Component {

    constructor(props) {
        super(props)
        
        let shelves = this.props.n ? this.props.n : 3;
        this.shelvesDistance = 
            (STYLE_CONSTANTS.WINDOW.HEIGHT 
                - 2 * STYLE_CONSTANTS.NAV_HEIGHT
                - shelves * (2 * padding + hLineHeight)) /
            (shelves + 1);
        
        let offsets = [];
        for (let i = 0; i < shelves; ++i) {
            offsets.push(STYLE_CONSTANTS.NAV_HEIGHT + (i+1) * this.shelvesDistance);
        }
        
        this.state = {
            shelves: shelves,
            shelfOffset: offsets,
            pan: new Animated.ValueXY()
        };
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
            },

            onPanResponderMove: Animated.event([
                null, {dx: this.state.pan.x, dy: this.state.pan.y},
            ]),
      
            onPanResponderRelease: (e, {vx, vy}) => {
                this.state.pan.flattenOffset();
            }
        });
    }

    render () {
        return (
            <View style={{position: 'absolute', width: '100%', height: '100%', alignItems: 'center'}}>
                {this._renderShelves()}
            </View>
        );
    }

    _renderShelves = () => {
        let shelves = [];
        for (let i = 0; i < this.state.shelves; ++i) {
            shelves.push(this._renderShelf(i));
        }
        return shelves;
    }

    _renderShelf = (i) => {

        let offsetTop = this.state.shelfOffset[i];

        let pan = this.state.pan;
        let [translateX, translateY] = [pan.x, pan.y];
        let imageStyle = {transform: [{translateX}, {translateY}]};

        return (
            <Animated.View key={i} style={[{
                height: touchableHeight, width: '90%',
                top: offsetTop
            }, imageStyle]}
            onPressIn={(e) => {this.onPressInShelf(e, i)}}
            onPressOut={(e) => {this.onPressOutShelf(e, i)}}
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

    //  ===================
    // Drag events
    //  ===================

    onPressInShelf = (e, i) => {
        console.warn("Pressed in: " + i)
    }

    onPressOutShelf = (e, i) => {
        console.warn("Pressed out: " + i)
        console.warn(e.nativeEvent.locationX)
    }
}
