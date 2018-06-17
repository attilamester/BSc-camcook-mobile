import React, {Component}   from 'react';
import {View, Image,
    TouchableOpacity,
    PanResponder,
    Animated}               from 'react-native';
import {Button, Icon}       from 'react-native-material-ui';
import DraggableShelf       from './DraggableShelf';
import I18n                 from '../../util/i18n/i18n';
import {STYLES,
    STYLE_CONSTANTS}        from '../../styles/Style'

export default class Shelves extends Component {

    constructor(props) {
        super(props)
                
        this.state = {
            n: this.props.n ? this.props.n : 3
        };

        this.shelves = [];
    }

    render () {
        let shelves = [];
        for (let i = 0; i < this.state.n; ++i) {
            shelves.push(<DraggableShelf 
                key={i} 
                n={this.state.n} 
                index={i}
                ref={(shelf) => { this.shelves[i] = shelf; }}
            />);
        }

        return (
            <View style={{position: 'absolute', width: '100%', height: '100%', alignItems: 'center'}}>
                {shelves}
            </View>
        );
    }

    getOffsets = () => {
        let offsets = this.shelves.map((ref) => ref.getOffset())
            .sort();
        return offsets;
    }
}
