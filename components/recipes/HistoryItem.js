import React, {Component}               from 'react';
import {View, Text, Image, Alert,
    TouchableOpacity}                   from 'react-native';
import {STYLES, STYLE_CONSTANTS}        from '../../styles/Style'
import {Button}                         from 'react-native-material-ui';
import Icon                             from 'react-native-vector-icons/MaterialIcons';
import {GetLanguageFromLocale}          from '../../util/Util';
import I18n                             from '../../util/i18n/i18n';

let ITEM_HEIGHT = 150;
const LIST_ICON_SIZE = 30;

export default class HistoryItem extends Component {

    constructor(props) {
        super(props);

        this.state = {
            first: this.props.first,
            index: this.props.index,
            deleteItem: this.props.deleteItem,
            onPress: this.props.onPress,
            
            base64_segmented_img: this.props.base64_segmented_img,
            date: this.props.date,
            recipes: this.props.recipes,
            detected_objects: this.props.detected_objects.map(item => I18n.t('ingredients.' + item)).join(", "),

            selectedForDelete: this.props.selectedForDelete
        }
    }

    confirmDelete = () => {
        Alert.alert(
            I18n.t('history.delete.message'),
            '',
            [
              {text: I18n.t('history.delete.cancel'), onPress: () => {}, style: 'cancel'},
              {text: I18n.t('history.delete.ok'),     onPress: () => {this.state.deleteItem(this.state.index);}}
            ],
            { cancelable: false }
          );
    }

    _dateToString = (date) => {
        let dateString = '';
        let parts = [];
        if (GetLanguageFromLocale(I18n.locale) == 'hu') {
            parts = [date.year, date.month, date.day];
        } else {
            parts = [date.day, date.month, date.year];
        }
        
        dateString += parts[0].toString(); dateString += '.';
        dateString += parts[1].toString(); dateString += '.';
        dateString += parts[2].toString();
        
        dateString += ', '
        dateString += date.hour.toString(); dateString += ':';
        dateString += date.min.toString();

        return dateString;
    }

    _renderLine = (key, value) => (
        <View style={{flex: 1, flexDirection: 'row', justifyContent:'flex-start', alignItems: 'center', paddingRight: LIST_ICON_SIZE}}>
            <Icon name='chevron-right' size={LIST_ICON_SIZE} color={STYLE_CONSTANTS.MAGIC_RED_COLOR} fontWeight={'bold'}/>
            <Text style={{color: STYLE_CONSTANTS.MAGIC_RED_COLOR}}>
                {key}
            </Text>
            <Text style={[STYLES.BLACK, {fontStyle: 'italic'}]}>
                {value}
            </Text>
        </View>
    )

    render () {
        return (
        <View>
            {this.state.first ? 
            (<View style={STYLES.CONTENT_SEPARATOR}></View>) : null}
            <TouchableOpacity
                onPress={() => {this.state.onPress(this.state.index)}}
            >
                <View style={{
                    flex: 1,
                    flexDirection: 'row',
                    height: ITEM_HEIGHT,
                }}>
                    <View style={{flex: 1}}>
                        <Image style={{
                                // width: 100, 
                                height: ITEM_HEIGHT, 
                                resizeMode: Image.resizeMode.contain, 
                                // borderWidth: 1, 
                                // borderColor: 'red',
                                flex: 1,
                            }}
                            source={{uri: 'data:image/png;base64,' + this.state.base64_segmented_img}}/>
                    </View>
                    <View style={{flex: 2}}>
                        {this._renderLine(I18n.t('history.date'), this._dateToString(this.state.date))}
                        {this._renderLine(I18n.t('history.detected'), this.state.detected_objects)}
                        {this._renderLine(I18n.t('history.found'), this.state.recipes.length)}
                    </View>
                    
                    <View style={{position: 'absolute',
                                bottom: 0,
                                right: 0}}>
                    <Icon.Button
                            underlayColor="transparent"
                            activeOpacity={1}
                            name="delete"
                            size={40}
                            style={{paddingHorizontal: 0}}
                            color={STYLE_CONSTANTS.MAGIC_RED_COLOR}
                            backgroundColor='transparent'
                            borderRadius={0}
                            onPress={this.confirmDelete}>
                    </Icon.Button>
                    </View>
                    
                </View>
            </TouchableOpacity>
            <View style={STYLES.CONTENT_SEPARATOR}></View>
        </View>
        );
    }
};