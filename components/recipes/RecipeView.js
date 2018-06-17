import React, {Component}           from 'react';
import {Dimensions, 
    Animated,
    View, 
    Text, 
    FlatList, 
    ScrollView, 
    ImageBackground}                from 'react-native';
import {Button}                     from 'react-native-material-ui';
import Icon                         from 'react-native-vector-icons/MaterialIcons';
import {STYLES,
    STYLE_CONSTANTS}                from '../../styles/Style';
import I18n                         from '../../util/i18n/i18n';

const WINDOW_HEIGHT = Dimensions.get('window').height;
const LIST_ICON_SIZE = 30;
const LIST_ICON_COLOR = "rgb(100, 100, 100)";

const HEADER_MAX_HEIGHT = Math.floor(WINDOW_HEIGHT * 30 / 100);
const HEADER_MIN_HEIGHT = STYLE_CONSTANTS.NAV_HEIGHT + 50;
const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

export default class RecipeView extends Component {
    constructor(props) {
        super(props);

        console.log('=== Rendering Recipe ===');

        // Some values must be mapped to an object containing key field - required by FlatList
        this.state = {
            'ingredients_all':      this.props.data['ingredients_all']    .map(ingr => ({key: ingr, text: ingr})),
            'ingredients_missing':  this.props.data['ingredients_missing'].map(ingr => ({key: ingr, text: ingr})),
            'title':                this.props.data['title'],
            'img_src':              {uri: this.props.data["img_src"]},
            'img_load_error':       true,
            'steps':                this.props.data['steps']              .map(step => ({key: step, text: step})),
            'scrollVertical':       new Animated.Value(0),
            'title_no_of_lines':    new Animated.Value(4)
        };
        this.state["scrollVertical"].addListener((e) => {
            this.updateTitleNoOfLines(e.value);
        })
    }

    renderRecipeListItem_all = ({item}) => this.renderRecipeListItem({item}, 'add-circle-outline', STYLE_CONSTANTS.MAGIC_RED_COLOR, LIST_ICON_SIZE, 'center')

    renderRecipeListItem_missing = ({item}) => this.renderRecipeListItem({item}, 'clear', 'red', LIST_ICON_SIZE, 'center')

    renderRecipeListItem_steps = ({item}) => this.renderRecipeListItem({item}, 'chevron-right', STYLE_CONSTANTS.MAGIC_RED_COLOR, LIST_ICON_SIZE, 'flex-start')

    renderRecipeListItem = ({item}, icon_name, icon_color, icon_size, vAlign) => {
        return (
        <View style={{flex: 1, flexDirection: 'row', justifyContent:'flex-start', alignItems: vAlign, paddingRight: LIST_ICON_SIZE}}>
            <Icon name={icon_name} size={icon_size} color={icon_color} fontWeight={'bold'}/>
            <Text style={[STYLES.BLACK, STYLES.RECIPE_LIST_ITEM]}>            
                {item.text}
            </Text>
        </View>
        )
    }

    updateTitleNoOfLines = (offsetY) => {
        if (offsetY >= 120) {
            this.state["title_no_of_lines"].setValue(1);
        } else if (offsetY >= 70)  {
            this.state["title_no_of_lines"].setValue(2);
        } else if (offsetY >= 30)  {
            this.state["title_no_of_lines"].setValue(3);
        } else {
            this.state["title_no_of_lines"].setValue(4);
        }
    }

    scrollEventWrapper = (e) => {
        Animated.event(
            [
              {nativeEvent: {contentOffset: {y: this.state["scrollVertical"]}}}
            ],
        )(e)
    }

    renderRecipeParallaxHeader = (
        header_height,
        header_red_overlay_opacity,
        header_black_overlay_opacity,
        header_title_size, 
        header_title_padding_bottom, 
        header_elevation) => {

        return (
        <Animated.View style={[
            STYLES.RECIPE_HEAD, 
            {
                height: header_height,
                elevation: header_elevation,
                backgroundColor: '#000'
            }
        ]}>
            <Animated.Image
                style={[
                    STYLES.RECIPE_HEAD_IMAGE, 
                    {
                        height: '100%',
                        // opacity: HEADER_IMAGE_OPACITY, 
                        // transform: [{
                        //     translateY: HEADER_IMAGE_TRANSLATE
                        // }]
                    }
                ]}
                onError={(er) => {
                    this.setState({
                        "img_src": require('../../styles/not-found.jpg')
                    });
                }}
                source={this.state["img_src"]} />
            <Animated.View style={{
                position: 'absolute', top:0, bottom:0, left:0, right:0, 
                height: header_height,                 
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                opacity: header_black_overlay_opacity}} />
            <Animated.View style={{
                position: 'absolute', top:0, bottom:0, left:0, right:0, 
                height: header_height,                 
                backgroundColor: STYLE_CONSTANTS.MAGIC_RED_COLOR, 
                opacity: header_red_overlay_opacity}} />
            <Animated.View style={{flex: 1}}>
                <Animated.Text style={[
                        STYLES.RECIPE_TITLE, 
                        {
                            fontSize: header_title_size,
                            paddingBottom: header_title_padding_bottom,
                            paddingRight: 10
                        }
                    ]}
                    // allowFontScaling={true}
                    // adjustFontSizeToFit={true}
                    numberOfLines={this.state["title_no_of_lines"]}
                >
                    {this.state['title']}
                </Animated.Text>
            </Animated.View>
        </Animated.View>
        );
    }

    renderRecipeBodyIngredients = () => {
        return (
        <View style={STYLES.RECIPE_INGREDIENTS_CONTAINER}>
            <View style={STYLES.RECIPE_INGREDIENTS_ALL_CONTAINER}>
                <Text style={STYLES.RECIPE_INGREDIENTS_TITLE}>
                    {I18n.t('recipe.ingredients')}
                </Text>
                <FlatList
                    scrollEnabled={false}
                    data={this.state['ingredients_all']}
                    renderItem={this.renderRecipeListItem_all}
                />
            </View>
            {
                this.state["ingredients_missing"].length != 0 ? 
                (
                    <View style={STYLES.RECIPE_INGREDIENTS_MISSING_CONTAINER}>
                        <Text style={STYLES.RECIPE_INGREDIENTS_TITLE}>
                            {I18n.t('recipe.missing')}
                        </Text>
                        <FlatList
                            scrollEnabled={false}
                            data={this.state['ingredients_missing']}
                            renderItem={this.renderRecipeListItem_missing}
                        />
                    </View>
                ) : (null)
            }
        </View>
        );
    }

    renderRecipeBodySteps = () => {
        return (
        <View style={STYLES.RECIPE_STEPS_CONTAINER}>                       
            <Text style={STYLES.RECIPE_STEPS_TITLE}>
                {I18n.t('recipe.steps')}
            </Text>
            <FlatList
                scrollEnabled={false}
                data={this.state['steps']}
                renderItem={this.renderRecipeListItem_steps}
            />
        </View>
        );
    }
    
    render () {        
        const HEADER_ACTUAL_HEIGHT = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE],
            outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
            extrapolate: 'clamp',
        });
        const HEADER_IMAGE_OPACITY = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
            outputRange: [1, 1, 0],
            extrapolate: 'clamp',
        });
        const HEADER_RED_OVERLAY_OPACITY = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
            outputRange: [0, 0, 0.7],
            extrapolate: 'clamp',
        });
        const HEADER_BLACK_OVERLAY_OPACITY = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
            outputRange: [0.7, 0.7, 0],
            extrapolate: 'clamp',
        });
        const HEADER_TITLE_SIZE = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
            outputRange: [30, 30, 24],
            extrapolate: 'clamp',
        });
        const HEADER_TITLE_PADDING_BOTTOM = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE],
            outputRange: [5, 12],
            extrapolate: 'clamp',
        });
        const HEADER_ELEVATION = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE *3/4, HEADER_SCROLL_DISTANCE],
            outputRange: [0, 0, 20],
            extrapolate: 'clamp',
        });

        // noOfLines expects int values, so need to map each event to an int number
        // var input_range  = Array(HEADER_SCROLL_DISTANCE + 1).fill().map((_, i) => i); // [0 .. HEADER_SCROLL_DISTANCE]
        // var output_range = input_range.map((i) => (i <= HEADER_SCROLL_DISTANCE * 2/3 ? 5 : 1));
        // console.log(input_range.toString())
        // console.log(output_range.toString())
        // const HEADER_NO_OF_LINES = this.state["scrollVertical"].interpolate({
        //     // inputRange: [0, HEADER_SCROLL_DISTANCE *0.999, HEADER_SCROLL_DISTANCE],
        //     // outputRange: [3, 3, 1],
        //     inputRange:  input_range,
        //     outputRange: output_range,
        //     extrapolate: 'clamp',
        // });
        
        return (
        <View style={STYLES.CONTAINER}>
            <Animated.ScrollView style={{flex: 1}}
                scrollEventThrottle={16}
                onScroll={
                    this.scrollEventWrapper.bind(this)
                }>
                <View style={[STYLES.RECIPE_BODY, {paddingTop: HEADER_MAX_HEIGHT}]}>
                    {this.renderRecipeBodyIngredients()}

                    <View style={STYLES.CONTENT_SEPARATOR}></View>

                    {this.renderRecipeBodySteps()}
                </View>
            </Animated.ScrollView>

            {this.renderRecipeParallaxHeader(
                HEADER_ACTUAL_HEIGHT, 
                HEADER_RED_OVERLAY_OPACITY,
                HEADER_BLACK_OVERLAY_OPACITY,
                HEADER_TITLE_SIZE, 
                HEADER_TITLE_PADDING_BOTTOM,
                HEADER_ELEVATION)}

        </View>
        );
    };
}