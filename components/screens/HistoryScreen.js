import React, {Component}               from 'react';
import {View, Text, Alert, Picker, 
    TextInput, FlatList}                from 'react-native';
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
import RadioForm                        from 'react-native-simple-radio-button';
import I18n                             from '../../util/i18n/i18n';
import HistoryItem                      from '../recipes/HistoryItem';
import ResultView                       from '../recipes/ResultView';

let MAX_HISTORY_ITEMS = 15;

export default class HistoryScreen extends Component {


    constructor() {
        super();
        
        // console.log("=== Settings. const ===");
        
        this._unmounted = false;
        this.state = {
            loadingDatabase: true,
            language: '',
            site: '',
            recipeCount: '',
            showHistory: -1
        };

        this.deleteItem = this.deleteItem.bind(this)
    }

    displayEmpytHistoryAlert = () => {
        Alert.alert("Empty history", "Take some photos to create your history.", 
            [
                {
                    text: 'OK', onPress: () => {
                        this.props.screenProps.backToMainFromHistory();
                        // this.props.navigation.navigate('MainScreen');
                    }
                }
            ],
            {
                onDismiss: () => {
                    this.props.screenProps.backToMainFromHistory();
                    // this.props.navigation.navigate('MainScreen')
                }
            }
        );
    }

    deleteItem = (index) => {
        let newHistory = this.state.history;
        newHistory.splice(index, 1);
        if (newHistory.length > 0) {
            newHistory[0].first = true;
            for (let i = index; i < newHistory.length; ++i) {
                newHistory[i].index -= 1;
            }
        }
        this.setState({
            loadingDatabase: true
        });
        this.setState({
            history: newHistory,
            count: newHistory.length,
            selectedForDelete: this.state.selectedForDelete - 1,
        }, () => {
            this.setState({
                loadingDatabase: false
            });
            if (!WriteDatabase("history", JSON.stringify(newHistory))) {
                Alert("Warning", "Some settings could not be saved");
            }

            if (newHistory.length == 0) {
                this.displayEmpytHistoryAlert();
            }
        });
    }

    showHistory = (index) => {
        this.setState({
            showHistory: index
        });
    }

    componentDidMount = () => {
        this.readDatabase().then((history) => {
    
            if (!this._unmounted) {
                /**
                 * This is a callback method. 
                 * During this wait, component may have been reinitialized, due to local change.
                 * This does happen, on app start.
                 */
                if (history == null || history.length == 0) {
                    this.displayEmpytHistoryAlert();
                    return;
                }

                // Check for too long history
                if (history.length > MAX_HISTORY_ITEMS) {
                    history.length = MAX_HISTORY_ITEMS;
                    Alert.alert(I18n.t('history.alertTooMany'), I18n.t('history.messageTooMany'));
                    if (!WriteDatabase("history", JSON.stringify(history))) {
                        Alert("Warning", "Could not update history");
                    }
                }
                
                // At render, first item should show a separator View
                history[0].first = true;

                // FlatList needs each of its elements to have a `key` attr.
                for (let i = 0; i < history.length; ++i) {                    
                    history[i].key = i.toString();
                    history[i].index = i;
                }

                this.setState({
                    loadingDatabase: false,
                    history: history,
                    // count: history.length, // just for sake of re-rendering
                    // language:    settings.language
                });
                console.log("=== History ===")
                console.log(history);
            }
        });
    }

    componentWillUnmount() {
        this._unmounted = true;
    }

    readDatabase = async () => {
        console.log("-- readingdatabase: history");
        let history  = await ReadDatabase("history");
        console.log("-- read: OK");
        return JSON.parse(history);
    }

    renderHistory = ({item}) => (
        <HistoryItem {...item}
            deleteItem={this.deleteItem}
            onPress={this.showHistory}
        />
    )
    
    renderHistoryContent = () => {
        if (this.state.showHistory == -1) {
            return (
            <View style={{flex: 1, width: '100%'}}>
            <View style={{flex: 1, width: '100%', paddingTop: STYLE_CONSTANTS.NAV_HEIGHT}}>
                <FlatList
                    removeClippedSubviews={false}
                    scrollEventThrottle={0}
                    data={this.state.history}
                    pagingEnabled={true}
                    showsHorizontalScrollIndicator={true}
                    renderItem={this.renderHistory}
                />
            </View>
            </View>);
        } else {
            return (
            <ResultView
                time={'history'}
                base64_segmented_img={this.state.history[this.state.showHistory].base64_segmented_img}
                detected_objects={this.state.history[this.state.showHistory].detected_objects}
                navigation={this.props.navigation}
                recipes={this.state.history[this.state.showHistory].recipes}
            />);
        }        
    }
    

    render () {
        if (this.props.navigation.state.params && this.props.navigation.state.params.navigatedFromResultView) {
            this.props.navigation.state.params.navigatedFromResultView = false;
            this.state.showHistory = -1
        }

        return (
        <View style={STYLES.CONTAINER}>
            <NavigationBar 
                onClickMethod={() => this.props.navigation.navigate('DrawerOpen')}
                navBarStyle={{}}
                hamburgerColor={this.state.showHistory == -1 ? STYLE_CONSTANTS.MAGIC_RED_COLOR : 'white'} />

            { this.state.loadingDatabase ? (<Loading />) : 
                this.renderHistoryContent()
            }
        </View>
        );
    }
};