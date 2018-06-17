import React, {Component}               from 'react';
import {View, Text, Alert, Picker, 
    TextInput}                          from 'react-native';
import {Button}                         from 'react-native-material-ui';
import Icon                             from 'react-native-vector-icons/MaterialIcons';
import NavigationBar                    from '../util/NavigationBar'
import Loading                          from '../util/Loading'
import {
    ReadDatabase,
    MultiWriteDatabase,
    GetLanguageFromLocale,
    WriteDatabase}                      from '../../util/Util';
import {STYLES,
    STYLE_CONSTANTS}                    from '../../styles/Style';
import {APP_DEFAULT_LANGUAGE, 
    SERVER_URL}                         from '../../util/Config';
import DATABASE                         from '../../util/database.json';
import RadioForm                        from 'react-native-simple-radio-button'
import I18n                             from '../../util/i18n/i18n';

export default class Settings extends Component {


    constructor() {
        super();
        
        // console.log("=== Settings. const ===");
        
        this._unmounted = false;
        this.state = {
            loadingDatabase: true,
            language: '',
            site: '',
            recipeCount: '',
            shelfCount: ''
        };

    }

    componentDidMount = () => {
        this.getSettings().then((settings) => {
            // console.log(settings);
    
            if (!this._unmounted) {
                /**
                 * This is a callback method. 
                 * During this wait, component may have been reinitialized, due to local change.
                 * This does happen, on app start.
                 */
                this.setState({
                    loadingDatabase: false,
                    language:    settings.language,
                    site:        settings.site        ? settings.site        : DATABASE.sites[0],
                    recipeCount: settings.recipeCount ? settings.recipeCount : DATABASE.recipeCountMin,
                    shelfCount:  settings.shelfCount  ? settings.shelfCount  : 0,
                    serverURL:   settings.serverURL   ? settings.serverURL   : SERVER_URL
                });
            }
        });
    }

    componentWillUnmount() {
        this._unmounted = true;
     }

    getSettings = async () => {
        let language    = GetLanguageFromLocale(I18n.locale);
        let site        = await ReadDatabase("site");
        let recipeCount = await ReadDatabase("recipeCount");
        let shelfCount  = await ReadDatabase("shelfCount");
        let serverURL   = await ReadDatabase("serverURL");
        return {language: language, site: site, recipeCount: recipeCount, shelfCount: shelfCount, serverURL: serverURL};
    }

    updateLanguage = (newLang) => {
        I18n.locale = newLang;
        
        this.setState({"language": newLang}, () => {
            if (!WriteDatabase("language", newLang)) {
                Alert("Warning", "Some settings could not be saved");
            }
            this.props.screenProps.languageUpdate(newLang);
        });
    }

    updateSite = (itemValue, itemKey) => {
        this.setState({"site": itemValue}, () => {
            if (!WriteDatabase("site", itemValue)) {
                Alert("Warning", "Some settings could not be saved");
            }
        });
    }

    updateRecipeCount = (itemValue, itemKey) => {
        this.setState({"recipeCount": itemValue}, () => {
            if (!WriteDatabase("recipeCount", itemValue)) {
                Alert("Warning", "Some settings could not be saved");
            }
        });
    }

    updateShelfCount = (itemValue, itemKey) => {
        this.setState({"shelfCount": itemValue}, () => {
            if (!WriteDatabase("shelfCount", itemValue)) {
                Alert("Warning", "Some settings could not be saved");
            }
            this.props.screenProps.shelvesUpdated();
        });
    }

    updateServerURL = () => {
        if (!WriteDatabase("serverURL", this.state.serverURL)) {
            Alert("Warning", "Some settings could not be saved");
        }
    }

    _renderSetting = (settingLabel, selectedValue, onValueSelect, label_values) => {
        return (
        <View style={{width: '100%', justifyContent: "flex-start"}}>
            <View style={{flexDirection: 'row'}}>
                <Icon name="chevron-right" size={27} color={STYLE_CONSTANTS.MAGIC_RED_COLOR} fontWeight={'bold'}/>
                <Text style={STYLES.SETTINGS_LABEL}>{settingLabel}</Text>
            </View>
            <Picker selectedValue={selectedValue}
                    onValueChange={(itemValue, intemKey) => onValueSelect(itemValue)}>
                {
                    label_values.map(([label, value]) => (
                        <Picker.Item label={label} value={value} key={value} />
                    ))
                }
            </Picker>
        </View>
        )
    }

    render () {
        return (
        <View style={STYLES.CONTAINER}>
            <NavigationBar 
                onClickMethod={() => this.props.navigation.navigate('DrawerOpen')}
                navBarStyle={{}}
                hamburgerColor={STYLE_CONSTANTS.MAGIC_RED_COLOR} />

            { this.state.loadingDatabase ? (<Loading />) : 
            (
            <View style={{flex: 1, width: '100%', paddingTop: STYLE_CONSTANTS.NAV_HEIGHT, paddingHorizontal: 20}}>

                {/* Language */}
                {
                    this._renderSetting(
                        I18n.t('settings.language'), 
                        this.state.language,
                        this.updateLanguage,
                        [["HU", "hu"], ["EN", "en"]]
                    )
                }

                {/* Scraper-site */}
                {
                    this._renderSetting(
                        I18n.t('settings.site'), 
                        this.state.site,
                        this.updateSite,
                        DATABASE.sites.map((site) => [site, site])
                    )
                }

                {/* Max. recipes / request */}
                {
                    this._renderSetting(
                        I18n.t('settings.recipeCount'), 
                        this.state.recipeCount,
                        this.updateRecipeCount,
                        Array(parseInt(DATABASE.recipeCountMax) - parseInt(DATABASE.recipeCountMin) + 1).fill().map((_, i) => 
                            {
                                let index = String(i + parseInt(DATABASE.recipeCountMin));
                                return [index, index];
                            }
                        )
                    )
                }

                {/* Fridge shelves - guide lines */}
                {
                    this._renderSetting(
                        I18n.t('settings.shelves'), 
                        this.state.shelfCount,
                        this.updateShelfCount,
                        Array(7).fill().map((_, i) => 
                            {
                                let index = String(i);
                                return [index, index];
                            }
                        )
                    )
                }

                {/* Server IP */}
                <View style={{width: '100%', justifyContent: "flex-start"}}>
                    <View style={{flexDirection: 'row'}}>
                        <Icon name="chevron-right" size={27} color={STYLE_CONSTANTS.MAGIC_RED_COLOR} fontWeight={'bold'}/>
                        <Text style={STYLES.SETTINGS_LABEL}>{I18n.t('settings.serverURL')}</Text>
                    </View>
                    <TextInput
                        underlineColorAndroid='transparent'
                        style={{
                            fontSize: 16,
                            height: 40,
                            borderBottomColor: STYLE_CONSTANTS.MAGIC_RED_COLOR, 
                            borderBottomWidth: 2}}
                        onChangeText={(text) => this.setState({serverURL: text})}
                        onEndEditing={this.updateServerURL}
                        value={this.state.serverURL}
                    />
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


    