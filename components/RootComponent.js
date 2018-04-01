import React, { Component }     from 'react';
import { ThemeProvider }        from 'react-native-material-ui';
import { DrawerNavigator }      from 'react-navigation';
import MainScreen               from './MainScreen';
import Loading                  from './util/Loading'

const RootDrawer = DrawerNavigator(
    {
        MainScreen: {
            screen: MainScreen
        },
        Second: {
            screen: Loading
        }
    },
    {
        // drawerBackgroundColor: 'rgb(150, 150, 150)',
        style: {
            
        },
        containerConfig: '',
        contentOptions: {
            // activeTintColor: '',
            // activeBackgroundColor: 'green',
            // inactiveTintColor: 'white',
            // inactiveBackgroundColor: 'black',
            itemsContainerStyle: {},
            style: {},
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