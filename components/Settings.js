import React, {Component}               from 'react';
import {View, Text, Alert, Picker}      from 'react-native';
import {Button}                         from 'react-native-material-ui';
import Icon                             from 'react-native-vector-icons/MaterialIcons';
import NavigationBar                    from './util/NavigationBar'
import Loading                          from './util/Loading'
import {ResolveLanguage,
    ReadDatabase,
    MultiWriteDatabase,
    WriteDatabase}                      from '../util/Util';
import {STYLES, 
    MAGIC_RED_COLOR, 
    NAV_HEIGHT}                         from '../styles/Style';
import {APP_DEFAULT_LANGUAGE}           from '../util/Config';
import DATABASE                         from '../util/database.json';
import RadioForm                        from 'react-native-simple-radio-button'

var LANG = ResolveLanguage(DATABASE.languages[0]);
var PickerBugUpdateFromUser = true;

export default class Settings extends Component {
    /**
     * For DrawerNavigator
     */
    static navigationOptions = ({navigation}) => ({
        drawerLabel: ({tintColor, focused}) => /*navigation.state.params.label*/LANG.drawerLabel.settings,
        drawerIcon: ({tintColor}) => (
            <Icon name="settings" size={27} color={tintColor}/>
        ),
      });

    constructor() {
        super();
        console.log("=== Settings. const ===");
        // const { params } = this.props.navigation.state;
        // console.log(params);
        this.state = {
            loadingDatabase: true
        };
        
        this.getSettings().then((settings) => {
            console.log(settings);
            
            let language =   settings.language    ? settings.language    : DATABASE.languages[0];
            LANG = ResolveLanguage(language);

            this.setState({
                loadingDatabase: false,
                language:    language,
                site:        settings.site        ? settings.site        : DATABASE.sites[0],
                recipeCount: settings.recipeCount ? settings.recipeCount : DATABASE.recipeCountMin
            });
        })
    }

    getSettings = async () => {
        let language    = await ReadDatabase("language");
        let site        = await ReadDatabase("site");
        let recipeCount = await ReadDatabase("recipeCount");
        return {language: language, site: site, recipeCount: recipeCount};
    }

    updateLanguage = (newLang) => {
        // console.log("Update lang:" + oldLang + " " + newLang);
        // if (!PickerBugUpdateFromUser) {
        //     PickerBugUpdateFromUser = true;
        //     return;
        // }
        // PickerBugUpdateFromUser = false;
        LANG = ResolveLanguage(newLang);
        Settings.navigationOptions.drawerLabel = "LO";//LANG.drawerLabel.settings;
        this.setState({"language": newLang}, () => {
            WriteDatabase("language", newLang);
        });
    }

    updateSite = (itemValue, itemKey) => {
        this.setState({"site": itemValue}, () => {
            WriteDatabase("site", itemValue);
        });
    }

    updateRecipeCount = (itemValue, itemKey) => {
        this.setState({"recipeCount": itemValue}, () => {
            WriteDatabase("recipeCount", itemValue);
        });
    }

    // componentWillUnmount() {
    //     console.log("Saving dbase");
    //     if (!MultiWriteDatabase([
    //         ["language", this.state.language], 
    //         ["site", this.state.site]])) {
    //         Alert("Warning", "Could not save settings in app database.");
    //     }
    // }

    render () {
        return (
        <View style={STYLES.CONTAINER}>
            <NavigationBar 
                onClickMethod={() => this.props.navigation.navigate('DrawerOpen')}
                navBarStyle={{}}
                hamburgerColor={MAGIC_RED_COLOR} />

            { this.state.loadingDatabase ? (<Loading />) : 
            (
            <View style={{flex: 1, width: '100%', paddingTop: NAV_HEIGHT, paddingHorizontal: 20}}>

                {/* Language */}

                <View style={{width: '100%', justifyContent: "flex-start"}}>
                    <View style={{flexDirection: 'row'}}>
                        <Icon name="chevron-right" size={27} color={MAGIC_RED_COLOR} fontWeight={'bold'}/>
                        <Text style={STYLES.SETTINGS_LABEL}>{LANG.settings.language}</Text>
                    </View>
                    <Picker selectedValue={this.state.language}
                            onValueChange={(itemValue, intemKey) => this.updateLanguage(itemValue)}>
                        <Picker.Item label={"HU"} value="hu" />
                        <Picker.Item label={"EN"} value="en" />
                    </Picker>
                    {/* <View style={{justifyContent: 'center', alignItems: 'flex-start'}}>
                    <RadioForm
                        animation={false}
                        buttonColor={MAGIC_RED_COLOR}
                        selectedButtonColor={MAGIC_RED_COLOR}
                        radio_props={[
                            {label: LANG.languageBindings["hu"], value: "hu" },
                            {label: LANG.languageBindings["en"], value: "en" }
                            ]}
                        initial={this.state.language == "hu" ? 0 : 1}
                        onPress={(value) => {this.updateLanguage(value)}}
                    />
                    </View> */}
                </View>

                {/* Scraper-site */}

                <View style={{width: '100%', justifyContent: "flex-start"}}>
                    <View style={{flexDirection: 'row'}}>
                        <Icon name="chevron-right" size={27} color={MAGIC_RED_COLOR} fontWeight={'bold'}/>
                        <Text style={STYLES.SETTINGS_LABEL}>{LANG.settings.site}</Text>
                    </View>
                    <Picker selectedValue={this.state.site}
                            onValueChange={this.updateSite}>
                        {
                            DATABASE.sites.map((site) => (
                                <Picker.Item label={site} value={site} key={site} />
                            ))
                        }
                    </Picker>
                </View>

                {/* Max. recipes / request */}

                <View style={{width: '100%', justifyContent: "flex-start"}}>
                    <View style={{flexDirection: 'row'}}>
                        <Icon name="chevron-right" size={27} color={MAGIC_RED_COLOR} fontWeight={'bold'}/>
                        <Text style={STYLES.SETTINGS_LABEL}>{LANG.settings.recipeCount}</Text>
                    </View>
                    <Picker selectedValue={this.state.recipeCount}
                            onValueChange={this.updateRecipeCount}>
                        {
                            Array(parseInt(DATABASE.recipeCountMax) - parseInt(DATABASE.recipeCountMin) + 1).fill().map((_, i) => 
                                {
                                    let index = String(i + parseInt(DATABASE.recipeCountMin));
                                    return (<Picker.Item label={index} value={index} key={index} />);
                                }
                            )
                        }
                    </Picker>
                </View>

            </View>
            )}
        </View>
        );
    }
};

/**
<RadioForm
    animation={false}
    radio_props={[
        {label: 'param1', value: 0 },
        {label: 'param2', value: 1 }
        ]}
    initial={0}
    onPress={(value) => {this.setState({value:value})}}
/> 
*/


    