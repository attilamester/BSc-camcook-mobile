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

let nothing = () => {}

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
            selectedForDelete: 0
        };

        this.deleteItem = this.deleteItem.bind(this)
    }

    deleteItem = (index) => {
        let newHistory = this.state.history;
        newHistory.splice(index, 1);
        this.setState({
            loadingDatabase: true
        });
        this.setState({
            history: newHistory,
            count: newHistory.length,
            selectedForDelete: this.state.selectedForDelete - 1,
        }, () => {
            console.warn("Deletd");
            this.setState({
                loadingDatabase: false
            });
            if (!WriteDatabase("history", JSON.stringify(newHistory))) {
                Alert("Warning", "Some settings could not be saved");
            }
        });
    }

    bulkDelete = () => {
        let newHistory = this.state.history.filter(h => !h.selectedForDelete);
        this.setState({
            loadingDatabase: true
        });
        this.setState({
            history: newHistory,
            selectedForDelete: 0
        }, () => {
            this.setState({
                loadingDatabase: false
            });
            if (!WriteDatabase("history", JSON.stringify(newHistory))) {
                Alert("Warning", "Some settings could not be saved");
            }
        })

    }

    deselecteItem = (index) => {
        this.state.history[index].selectedForDelete = false;
        let tmp = this.state.history;
        this.setState({
            history: tmp,
            selectedForDelete: this.state.selectedForDelete - 1
        });
    }

    selectItem = (index) => {
        this.state.history[index].selectedForDelete = true;
        let tmp = this.state.history;
        this.setState({
            history: []
        });
        this.setState({
            history: tmp,
            selectedForDelete: this.state.selectedForDelete + 1
        });
    }

    onItemLongPress = (index) => {
        // triggered from child `HistoryItem` component
        this.selectItem(index);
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
                    return;
                }
                
                // At render, first item should show a separator View
                history[0].first = true;

                // FlatList needs each of its elements to have a `key` attr.
                for (let i = 0; i < history.length; ++i) {                    
                    history[i].key = i.toString();
                    history[i].index = i;
                    history[i].selectedForDelete = false;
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
            longPress={this.onItemLongPress} 
            onPress={() => {
                if (this.state.selectedForDelete != 0) {
                    if (item.selectedForDelete) {
                        this.deselecteItem(item.index);
                    } else {
                        this.selectItem(item.index);
                    }
                }
            }
            }/>
    )
    
    renderHistoryContent = () => (
        <View style={{flex: 1, width: '100%'}}>

            {this.state.selectedForDelete != 0 ? 
            (<View style={{position: 'absolute', top: 0, right: 0, width: 250, zIndex: 200, height: STYLE_CONSTANTS.NAV_HEIGHT}}>
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'flex-end'}}>
                    <Icon.Button
                        underlayColor="transparent"
                        activeOpacity={1}
                        name="delete"
                        size={30}
                        style={{paddingHorizontal: 0}}
                        color={STYLE_CONSTANTS.MAGIC_RED_COLOR}
                        backgroundColor='transparent'
                        borderRadius={0}
                        onPress={this.bulkDelete}>
                    </Icon.Button>
                </View>
            </View>) : (null)}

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
        </View>
    )
    

    render () {
        return (
        <View style={STYLES.CONTAINER}>
            <NavigationBar 
                onClickMethod={() => this.props.navigation.navigate('DrawerOpen')}
                navBarStyle={{}}
                hamburgerColor={STYLE_CONSTANTS.MAGIC_RED_COLOR} />

            { this.state.loadingDatabase ? (<Loading />) : 
                this.renderHistoryContent()
            }
        </View>
        );
    }
};