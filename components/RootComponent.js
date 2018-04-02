import React, { Component }     from 'react';
import { ThemeProvider }        from 'react-native-material-ui';
import { DrawerNavigator }      from 'react-navigation';
import MainScreen               from './MainScreen';
import Settings                 from './Settings'
import {STYLES, 
    MAGIC_RED_COLOR, 
    MAGIC_RED_COLOR_HEX,
    MAGIC_BLACK_OVERLAY}        from '../styles/Style'

const RootDrawer = DrawerNavigator(
    {
        MainScreen: {
            screen: MainScreen
        },
        Settings: {
            screen: Settings
        }
    },
    {
        initialRouteName: 'Settings',
        drawerBackgroundColor: MAGIC_BLACK_OVERLAY,
        style: {
        },
        containerConfig: '',
        contentOptions: {
            activeTintColor: 'white',
            activeBackgroundColor: MAGIC_RED_COLOR,
            inactiveTintColor: 'white',
            inactiveBackgroundColor: 'black',
            itemsContainerStyle: {},
            style: {
            },
            labelStyle: {}
        }
    }
);

export default class RootComponent extends Component {
    render() {
        return (
            <ThemeProvider uiTheme={{}}>
                <RootDrawer />
            </ThemeProvider>
        );
    }
  }