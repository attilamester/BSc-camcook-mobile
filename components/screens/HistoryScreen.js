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

export default class HistoryScreen extends Component {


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
        this.readDatabase().then((data) => {
    
            if (!this._unmounted) {
                /**
                 * This is a callback method. 
                 * During this wait, component may have been reinitialized, due to local change.
                 * This does happen, on app start.
                 */
                if (data.history == null) {
                    Alert.alert("Empty history", "Take some photos to create your history.", 
                        [
                            {text: 'OK', onPress: () => this.props.navigation.navigate('MainScreen')}
                        ],
                        {
                            onDismiss: () => this.props.navigation.navigate('MainScreen')
                        }
                    );
                    return;
                }
                this.setState({
                    loadingDatabase: false,
                    history: data.history
                    // language:    settings.language
                });
                console.log("=== History ===")
                console.log(data.history);
            }
        });
    }

    componentWillUnmount() {
        this._unmounted = true;
    }

    readDatabase = async () => {
        let language = GetLanguageFromLocale(I18n.locale);
        let history  = await ReadDatabase("history");
        return {language: language, history: history};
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

                
            </View>
            )}
        </View>
        );
    }
};    