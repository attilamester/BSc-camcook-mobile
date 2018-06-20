import React, { Component }     from 'react';
import { ThemeProvider }        from 'react-native-material-ui';
import { DrawerNavigator }      from 'react-navigation';
import MainScreen               from './screens/MainScreen';
import SettingsScreen           from './screens/SettingsScreen'
import HistoryScreen            from './screens/HistoryScreen'
import SampleScreen             from './screens/SampleScreen'
import AboutScreen              from './screens/AboutScreen'
import {
    ResolveLanguage,
    ReadDatabase,
    MultiWriteDatabase,
    WriteDatabase,
    GetAppLanguage,
    GetLanguageFromLocale,
    GetDefaultLanguage}         from '../util/Util';
import {
    STYLES, 
    STYLE_CONSTANTS}            from '../styles/Style';
import I18n                     from '../util/i18n/i18n';
import SideBar                  from './util/SideBar';

let screens = ["MainScreen", "SettingsScreen", "HistoryScreen", "SampleScreen", "AboutScreen"];

function createDrawerNavigatorWithSelectedScreen(activeIndex) {
    return DrawerNavigator(
        {
            MainScreen: {
                screen: MainScreen,
                // navigationOptions: {
                //     drawerLabel:
                // }
            },
            SettingsScreen: {
                screen: SettingsScreen,
            },
            HistoryScreen: {
                screen: HistoryScreen
            },
            SampleScreen: {
                screen: SampleScreen
            },
            AboutScreen: {
                screen: AboutScreen
            }
        },
        {
            // !!!
            // this is were drawer gets active screen: `initialRouteName`
            // !!!
            initialRouteName: screens[activeIndex],
            drawerBackgroundColor: STYLE_CONSTANTS.MAGIC_BLACK_OVERLAY,
            // drawerWidth: 60,
            style: {},
            containerConfig: '',
            contentComponent: (props) => (<SideBar {...props} />),
            contentOptions: {
                activeTintColor: 'white',
                activeBackgroundColor: STYLE_CONSTANTS.MAGIC_RED_COLOR,
                inactiveTintColor: 'white',
                inactiveBackgroundColor: 'black',
                itemsContainerStyle: {},
                style: {
                },
                labelStyle: {}
            }
        }
    );
}

const RootDrawer_main     = createDrawerNavigatorWithSelectedScreen(0);
const RootDrawer_settings = createDrawerNavigatorWithSelectedScreen(1);
const RootDrawer_history  = createDrawerNavigatorWithSelectedScreen(2);
const RootDrawer_sample   = createDrawerNavigatorWithSelectedScreen(3);
const RootDrawer_about    = createDrawerNavigatorWithSelectedScreen(4);

const SCREENS = {
    HOME: 0,
    SETTINGS: 1,
    HISTORY: 2,
    SAMPLE: 3,
    ABOUT: 4
}

export default class RootComponent extends Component {
    constructor() {
        super();

        console.log("== ROOT constructor ==");
        console.log(I18n.locale);

        // By default, equal to system locale on device
        this.state = {
            locale: I18n.locale,
            // onMainScreen: true,
            screen: SCREENS.ABOUT
        };
    }

    componentDidMount = () => {
        // After mount, set locale according to database, or to default value
        
        ReadDatabase("currentSysLocale", (sysLocale) => {
            if (!sysLocale) {
                /**
                 * This key not exists <=> app was freshly installed
                 * Save this sys locale, and by default, set app language to sys language
                 */
                WriteDatabase("currentSysLocale", I18n.locale);
                GetAppLanguage((lang) => {
                    // console.log("Root: get lang:" + lang);
                    I18n.locale = lang;
                    this.setState({locale: lang});
                });
            } else {
                /**
                 * The previous sys locale was saved. Check if it changed since then.
                 */
                if (sysLocale != I18n.locale) {
                    /**
                     * If changed <=> sys language has changed, change app language, too
                     */
                    WriteDatabase("currentSysLocale", I18n.locale);
                    let newLanguage = I18n.locale = GetLanguageFromLocale(I18n.locale);
                    WriteDatabase("language", newLanguage);
                    this.setState({locale: newLanguage});
                    console.log("Sys Changed, to: " + newLanguage);
                } else {
                    /**
                     * If not changed, get our preferred language from database
                     */
                    GetAppLanguage((lang) => {
                        console.log("Root: get lang:" + lang);
                        I18n.locale = lang;
                        this.setState({locale: lang});
                    });
                }
            }
        });
    }

    languageUpdate = (language) => {
        // Got update from settings view, on re-render should show SettingsScreen
        this.setState({
            locale: language,
            screen: SCREENS.SETTINGS
        });
    }

    backToMainFromHistory = () => {
        this.setState({
            screen: SCREENS.HISTORY
        });
        this.setState({
            screen: SCREENS.HOME
            // this is needed to refresh the state, because navigation within `SideBar` does not
            // alter this components state, just calls `navigation.navigate`
        });
    }

    shelvesUpdated = () => {
        this.setState({
            screen: SCREENS.SETTINGS
        });
        this.setState({
            screen: SCREENS.HOME
        });
    }

    render() {
        console.log("== Rendering ROOT " + I18n.locale);
        return (
        <ThemeProvider uiTheme={{}}>
            {
                // GetLanguageFromLocale(I18n.locale) == "hu" ? 
                this._renderRootDrawer(this.state.screen)
            }
        </ThemeProvider>
        );
    }

    _renderRootDrawer = (activeScreenIndex) => {
        let _screenProps = {languageUpdate: this.languageUpdate, backToMainFromHistory: this.backToMainFromHistory, shelvesUpdated: this.shelvesUpdated};
        switch (activeScreenIndex) {
            case SCREENS.HOME: return (
                (<RootDrawer_main screenProps={Object.assign(_screenProps, {activeIndex: 0})} />)
            );
            case SCREENS.SETTINGS: return (
                (<RootDrawer_settings screenProps={Object.assign(_screenProps, {activeIndex: 1})} />)
            );
            case SCREENS.HISTORY: return (
                (<RootDrawer_history screenProps={Object.assign(_screenProps, {activeIndex: 2})} />)
            );
            case SCREENS.SAMPLE: return (
                (<RootDrawer_sample screenProps={Object.assign(_screenProps, {activeIndex: 3})} />)
            );
            case SCREENS.ABOUT: return (
                (<RootDrawer_about screenProps={Object.assign(_screenProps, {activeIndex: 4})} />)
            );
        }

    }
}