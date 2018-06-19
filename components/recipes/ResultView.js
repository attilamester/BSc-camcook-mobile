import React, {Component}               from 'react';
import {View, FlatList, Text, Picker,
    TouchableOpacity, Alert}            from 'react-native';
import {Button}                         from 'react-native-material-ui';
import {
    STYLES,
    STYLE_CONSTANTS}                    from '../../styles/Style';
import SegmentationPreview              from './SegmentationPreview';
import RecipeView                       from './RecipeView';
import Icon                             from 'react-native-vector-icons/MaterialIcons';
import ModalDropdown                    from 'react-native-modal-dropdown';
import I18n from 'react-native-i18n';


const MODAL_WIDTH = 250;

export default class ResultView extends Component {
    constructor(props) {
        super(props);

        console.log("=== ResultView constr. ===");
        // Generate random key-string for preview page; not to ever happen, that a recipe has same title as this key
        preview_page_id = (Math.floor(Math.random() * 1000 + 1000)).toString();

        // Need to add key attr. to each object - required by FlatList
        pages = [
            {
                "key": preview_page_id,
                "base64_segmented_img": this.props.base64_segmented_img,
                "detected_objects": this.props.detected_objects
            }
        ];
        if (this.props.recipes.length != 0) {
            pages = pages.concat(this.props.recipes.map(
                (recipe) => { recipe["key"] = recipe["title"]; return recipe; })
            );
        }
        
        this.state = {
            'recipes': this.props.recipes,
            'pages': pages,
            'moreIconIsSelected': false,
        };

        let present_modalOptions = ['', I18n.t('segmentationResult.backToCamera'), I18n.t('segmentationResult.loadMore')];
        let present_modalActions = [this._modal_returnToCameraView, this._modal_loadMoreResults];
        let present_modalIcons   = ["camera-alt", "more-horiz"];

        let history_modalOptions = ['', I18n.t('segmentationResult.backToHistory')];
        let history_modalActions = [this._modal_returnToHistoryView];
        let history_modalIcons   = ["history"];
        
        switch (this.props.time) {
            case 'present': 
                this._modalOptions = present_modalOptions;
                this._modalActions = present_modalActions;
                this._modalIcons   = present_modalIcons;
                break;
            case 'history':
                this._modalOptions = history_modalOptions;
                this._modalActions = history_modalActions;
                this._modalIcons   = history_modalIcons;
                break;
            case 'sample':
                this._modalOptions = [];
                this._modalActions = [];
                this._modalIcons   = [];
                break;
        }
    }

    renderPreviewOrRecipe = ({item}) => (
        item.key == preview_page_id ? 
            <SegmentationPreview {...item} recipe_no={this.state.recipes.length}/> :
            <RecipeView data={item} />)

    render () {
        console.log("== Rendering ResultView ==");
        return (
        <View>
            <View style={{flex: 1}}>
                <FlatList
                    removeClippedSubviews={false}
                    scrollEventThrottle={0}
                    data={this.state.pages}
                    pagingEnabled={true}
                    horizontal={true}
                    showsHorizontalScrollIndicator={true}
                    renderItem={this.renderPreviewOrRecipe}
                />
            </View>
        {(this._modalOptions && this._modalOptions.length > 0) ? (
        <View style={{position: 'absolute', top: 0, right: 0, width: MODAL_WIDTH, zIndex: 200, height: STYLE_CONSTANTS.NAV_HEIGHT}}>
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'flex-end'}}>
                <Icon.Button
                    underlayColor="transparent"
                    activeOpacity={1}
                    name="more-vert"
                    size={30}
                    style={{paddingHorizontal: 0}}
                    color={this.state.moreIconIsSelected ? STYLE_CONSTANTS.MAGIC_RED_COLOR : "white"}
                    backgroundColor='transparent'
                    borderRadius={0}
                    onPress={this._modalWillOpen}>
                </Icon.Button>
            </View>
            <ModalDropdown
                ref={(modal) => { this._modal = modal; }}
                options={this._modalOptions}
                animated={true}

                style={{height: 0, 
                    position: 'absolute',
                    top:0,
                    right: 0,
                }}
                dropdownStyle={{height: this._modalOptions.length * STYLE_CONSTANTS.SIDE_BAR_ITEM_HEIGHT + 2, borderWidth: 0}}
                showsVerticalScrollIndicator={false}
                onDropdownWillHide={this._modalWillHide}
                
                renderRow={this._renderModalOption}
                renderSeparator={() => (null)}
                onSelect={(index, value) => index != 0 ? this._modalActions[index - 1]():null }
            />
        </View>
        ) : (null)}
        </View>
        );
    };

    _modalWillOpen = () => {
        this.setState({moreIconIsSelected: true});
        this._modal.show();
    }

    _modalWillHide = () => {
        this.setState({moreIconIsSelected: false});
    }

    _renderModalOption = (option, index, isSelected) => {
        if (index == 0) {
            return (
                <View style={{
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    backgroundColor: 'white',
                    height: STYLE_CONSTANTS.NAV_HEIGHT,
                    width: MODAL_WIDTH}}>
                    <Icon.Button
                        name="more-vert"
                        size={30}
                        style={{paddingHorizontal: 0}}
                        color={this.state.moreIconIsSelected ? STYLE_CONSTANTS.MAGIC_RED_COLOR : "white"}
                        backgroundColor='rgba(0, 0, 0, 0)'
                        borderRadius={0}>
                    </Icon.Button>
                </View>);
        } else {
            return (
                <TouchableOpacity
                    activeOpacity={0.5}
                    onPress={() => this._modalActions[index - 1]}>
                    <View style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'flex-end',
                        paddingHorizontal: 20,
                        height: STYLE_CONSTANTS.SIDE_BAR_ITEM_HEIGHT,
                        width: MODAL_WIDTH}}>
                        <View style={{width:'100%', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center'}}>
                            <Icon name={this._modalIcons[index - 1]} size={30} style={{marginRight: 5}}/>
                            <Text 
                                numberOfLines={1}
                                style={{
                                fontWeight: 'bold',
                                fontSize: STYLE_CONSTANTS.SIDE_BAR_FONT_SIZE
                            }}>{option}</Text>
                        </View>
                    </View>
                </TouchableOpacity>
            );
        }
    }

    _modal_returnToCameraView = () => {
        this.props.navigation.navigate("MainScreen", {
            navigatedFromResultView: true
        });
    }

    _modal_loadMoreResults = () => {
        Alert.alert("Feature unimplemented", "Sorry, maybe later :)");
    }

    _modal_returnToHistoryView = () => {
        this.props.navigation.navigate("HistoryScreen", {
            navigatedFromResultView: true
        });
    }

}
