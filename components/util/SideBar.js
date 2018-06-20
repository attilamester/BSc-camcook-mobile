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
    STYLE_CONSTANTS}                    from '../../styles/Style'
import I18n                             from '../../util/i18n/i18n';

export default class SideBar extends Component {
    constructor() {
        super();
        console.log("=== Side bar constr ===");

        this.state = {
            activeIndex: 0,
            activeTintColor: 'white',
            inactiveTintColor: 'rgb(200, 200, 200)',
            activeBackgroundColor: STYLE_CONSTANTS.MAGIC_RED_COLOR,
            inactiveBackgroundColor: 'transparent'
        }
    }

    componentWillMount = () => {
        this.state.activeIndex = this.props.screenProps.activeIndex;
    }

    renderSideBarItem = (active, label, iconName, route, index) => {
        let tintColor       = active ? this.state.activeTintColor       : this.state.inactiveTintColor;
        let backgroundColor = active ? this.state.activeBackgroundColor : this.state.inactiveBackgroundColor;

        return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
                if (this.state.activeIndex != index) {
                    this.setState({activeIndex: index});
                }
                this.props.navigation.navigate(route);
            }}>
            <View style={{
                flexDirection: 'row', 
                alignItems: 'center', 
                height: STYLE_CONSTANTS.SIDE_BAR_ITEM_HEIGHT,
                paddingLeft: 10,
                backgroundColor: backgroundColor,
                }}
                >
                <Icon name={iconName} size={27} color={tintColor}/>
                <Text style={{
                    color: tintColor,
                    fontSize: STYLE_CONSTANTS.SIDE_BAR_FONT_SIZE,
                    fontWeight: 'bold',
                    paddingLeft: 25,
                }}>{label}</Text>
            </View>
        </TouchableOpacity>
        );
    }

    render () {
        return (
        <ScrollView>
            <SafeAreaView forceInset={{ top: 'always', horizontal: 'never' }}>
                <View style={{paddingTop: 8,}}>
                    {this.renderSideBarItem(this.state.activeIndex == 0, I18n.t('drawerLabel.main'),     "home",     "MainScreen", 0)}
                    {this.renderSideBarItem(this.state.activeIndex == 1, I18n.t('drawerLabel.settings'), "settings", "SettingsScreen", 1)}
                    {this.renderSideBarItem(this.state.activeIndex == 2, I18n.t('drawerLabel.history'),  "history",  "HistoryScreen", 2)}
                    {this.renderSideBarItem(this.state.activeIndex == 3, I18n.t('drawerLabel.sample'),   "assistant","SampleScreen", 3)}
                    {this.renderSideBarItem(this.state.activeIndex == 4, I18n.t('drawerLabel.about'),    "info",     "AboutScreen", 4)}
                </View>
            </SafeAreaView>
        </ScrollView>
        );
    }
};