import React, {Component}               from 'react';
import {View, Text, ActivityIndicator}  from 'react-native';
import {Button}                         from 'react-native-material-ui';
import Icon                             from 'react-native-vector-icons/MaterialIcons';
import NavigationBar                    from './util/NavigationBar'
import {ResolveLanguage,
    ReadDatabase}                       from '../util'
import {STYLES, 
    MAGIC_RED_COLOR, 
    NAV_HEIGHT}                         from '../styles/Style'

var LANG = ResolveLanguage("hu");

export default class Settings extends Component {
    /**
     * For DrawerNavigator
     */
    static navigationOptions = {
        drawerLabel: LANG.drawerLabel.settings,
        drawerIcon: ({tintColor}) => (
            <Icon name="settings" size={27} color={tintColor}/>
        ),
      };

    constructor() {
        super();
        console.log("=== Settings. const ===");
    }

    render () {
        return (
        <View style={STYLES.CONTAINER}>
            <NavigationBar 
                onClickMethod={() => this.props.navigation.navigate('DrawerOpen')}
                navBarStyle={{}}
                hamburgerColor={MAGIC_RED_COLOR} />
            <View style={{flex: 1, width: '100%', paddingTop: NAV_HEIGHT, paddingHorizontal: 20}}>

                <View style={{flex: 1, width: '100%', flexDirection: "row", justifyContent: "flex-start", borderWidth:1}}>
                    <Text>{LANG.settings.language}</Text>
                </View>
                <View style={{flex: 1, width: '100%', flexDirection: "row", justifyContent: "flex-start", borderWidth:1}}>
                    <Text>{LANG.settings.site}</Text>
                </View>

            </View>
        </View>
        );
    }
};


    