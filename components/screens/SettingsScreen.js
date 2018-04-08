import React, {Component}               from 'react';
import {View, Text, Alert, Picker}      from 'react-native';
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
import {APP_DEFAULT_LANGUAGE}           from '../../util/Config';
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
            recipeCount: ''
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
                    recipeCount: settings.recipeCount ? settings.recipeCount : DATABASE.recipeCountMin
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
        return {language: language, site: site, recipeCount: recipeCount};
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

                <View style={{width: '100%', justifyContent: "flex-start"}}>
                    <View style={{flexDirection: 'row'}}>
                        <Icon name="chevron-right" size={27} color={STYLE_CONSTANTS.MAGIC_RED_COLOR} fontWeight={'bold'}/>
                        <Text style={STYLES.SETTINGS_LABEL}>{I18n.t('settings.language')}</Text>
                    </View>
                    <Picker selectedValue={this.state.language}
                            onValueChange={(itemValue, intemKey) => this.updateLanguage(itemValue)}>
                        <Picker.Item label={"HU"} value="hu" />
                        <Picker.Item label={"EN"} value="en" />
                    </Picker>
                </View>

                {/* Scraper-site */}

                <View style={{width: '100%', justifyContent: "flex-start"}}>
                    <View style={{flexDirection: 'row'}}>
                        <Icon name="chevron-right" size={27} color={STYLE_CONSTANTS.MAGIC_RED_COLOR} fontWeight={'bold'}/>
                        <Text style={STYLES.SETTINGS_LABEL}>{I18n.t('settings.site')}</Text>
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
                        <Icon name="chevron-right" size={27} color={STYLE_CONSTANTS.MAGIC_RED_COLOR} fontWeight={'bold'}/>
                        <Text style={STYLES.SETTINGS_LABEL}>{I18n.t('settings.recipeCount')}</Text>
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


    