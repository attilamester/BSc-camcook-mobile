import React, {Component}               from 'react';
import {
    View, 
    Text, 
    TouchableOpacity,
    ScrollView}                         from 'react-native';
import {SafeAreaView}                   from 'react-navigation'
import {Button}                         from 'react-native-material-ui';
import Icon                             from 'react-native-vector-icons/MaterialIcons';
import {STYLES,
    SIDE_BAR_FONT_SIZE,
    SIDE_BAR_ITEM_HEIGHT,
    MAGIC_RED_COLOR}                    from '../../styles/Style'
import I18n                             from '../../util/i18n/i18n';

export default class SideBar extends Component {
    constructor() {
        super();

        this.state = {
            activeTintColor: 'white',
            inactiveTintColor: 'rgb(200, 200, 200)',
            activeBackgroundColor: MAGIC_RED_COLOR,
            inactiveBackgroundColor: 'black'
        }
    }

    renderSideBarItem = (active, label, iconName, route) => {
        let tintColor       = active ? this.state.activeTintColor       : this.state.inactiveTintColor;
        let backgroundColor = active ? this.state.activeBackgroundColor : this.state.inactiveBackgroundColor;

        return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
                this.props.navigation.navigate(route);
            }}>
            <View style={{
                flexDirection: 'row', 
                alignItems: 'center', 
                height: SIDE_BAR_ITEM_HEIGHT,
                paddingLeft: 10,
                backgroundColor: backgroundColor,
                }}
                >
                <Icon name={iconName} size={27} color={tintColor}/>
                <Text style={{
                    color: tintColor,
                    fontSize: SIDE_BAR_FONT_SIZE,
                    fontWeight: 'bold',
                    paddingLeft: 25,
                }}>{label}</Text>
            </View>
        </TouchableOpacity>
        );
    }

    render () {
        // console.log("== SideBar render ==");
        return (
        <ScrollView>
            <SafeAreaView forceInset={{ top: 'always', horizontal: 'never' }}>
                <View style={{paddingTop: 8,}}>
                    {this.renderSideBarItem(true,  I18n.t('drawerLabel.main'),     "home",     "MainScreen")}
                    {this.renderSideBarItem(false, I18n.t('drawerLabel.settings'), "settings", "SettingsScreen")}
                </View>
            </SafeAreaView>
        </ScrollView>
        );
    }
};