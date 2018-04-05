import React, { Component }     from 'react';
import { ThemeProvider }        from 'react-native-material-ui';
import { DrawerNavigator }      from 'react-navigation';
import MainScreen               from './screens/MainScreen';
import SettingsScreen           from './screens/SettingsScreen'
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
    MAGIC_RED_COLOR, 
    MAGIC_RED_COLOR_HEX,
    MAGIC_BLACK_OVERLAY}        from '../styles/Style';
import I18n                     from '../util/i18n/i18n';
import SideBar                  from './util/SideBar';

function createDrawerNavigatorWithLocale(locale, defaultScreen) {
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
            }
        },
        {
            initialRouteName: defaultScreen,
            drawerBackgroundColor: MAGIC_BLACK_OVERLAY,
            // drawerWidth: 60,
            style: {},
            containerConfig: '',
            contentComponent: (props) => (<SideBar {...props} locale={locale}/>),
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
}

const RootDrawerHU_main     = createDrawerNavigatorWithLocale("hu", "MainScreen");
const RootDrawerHU_settings = createDrawerNavigatorWithLocale("hu", "SettingsScreen");
const RootDrawerEN_main     = createDrawerNavigatorWithLocale("en", "MainScreen");
const RootDrawerEN_settings = createDrawerNavigatorWithLocale("en", "SettingsScreen");

export default class RootComponent extends Component {
    constructor() {
        super();

        console.log("== ROOT constructor ==");
        console.log(I18n.locale);

        // By default, equal to system locale on device
        this.state = {
            locale: I18n.locale,
            onMainScreen: true,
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
            onMainScreen: false
        });
    }

    render() {
        console.log("== Rendering ROOT " + I18n.locale);
        let _screenProps = {languageUpdate: this.languageUpdate};
        return (
        <ThemeProvider uiTheme={{}}>
            {
                GetLanguageFromLocale(I18n.locale) == "hu" ? 
                    (this.state.onMainScreen ? 
                        (<RootDrawerHU_main     screenProps={_screenProps} />) :
                        (<RootDrawerHU_settings screenProps={_screenProps} />)
                    ) :
                    (this.state.onMainScreen ? 
                        (<RootDrawerEN_main     screenProps={_screenProps} />) :
                        (<RootDrawerEN_settings screenProps={_screenProps} />)
                    )
            }
        </ThemeProvider>
        );
    }
}