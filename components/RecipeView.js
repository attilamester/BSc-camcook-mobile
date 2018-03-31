import React, {Component} from 'react';
import {Dimensions, 
    Animated,
    View, 
    Text, 
    FlatList, 
    ScrollView, 
    ImageBackground} from 'react-native';
import {Button} from 'react-native-material-ui';
import Icon from 'react-native-vector-icons/MaterialIcons';
import STYLES from '../styles/Style'

const WINDOW_HEIGHT = Dimensions.get('window').height;
const LIST_ITEM_SIZE = 30;
const LIST_ITEM_COLOR = "rgb(100, 100, 100)";
const MAGIC_RED_COLOR = "rgb(90,5,5)";

export default class RecipeView extends Component {
    constructor(props) {
        super(props);
        // Some values must be mapped to an object containing key field - required by FlatList
        this.state = {
            'ingredients_all':      this.props.data['ingredients_all']    .map(ingr => ({key: ingr, text: ingr})),
            'ingredients_missing':  this.props.data['ingredients_missing'].map(ingr => ({key: ingr, text: ingr})),
            'title':                this.props.data['title'],
            'img_src':              this.props.data['img_src'],
            'steps':                this.props.data['steps']              .map(step => ({key: step, text: step})),
            'scrollVertical':       new Animated.Value(0),
        };
        // console.log('=== Rendering Recipe ===');
        // console.log(this.state);
    }

    componentDidMount = () => {
    }

    renderRecipeListItem_all = ({item}) => this.renderRecipeListItem({item}, 'add-circle-outline', MAGIC_RED_COLOR, LIST_ITEM_SIZE)

    renderRecipeListItem_missing = ({item}) => this.renderRecipeListItem({item}, 'clear', 'red', LIST_ITEM_SIZE)

    renderRecipeListItem_steps = ({item}) => this.renderRecipeListItem({item}, 'chevron-right', MAGIC_RED_COLOR, LIST_ITEM_SIZE)

    renderRecipeListItem = ({item}, icon_name, icon_color, icon_size) => {
        return (
        <View style={{flex: 1, flexDirection: 'row', justifyContent:'flex-start', alignItems: 'center', paddingRight: LIST_ITEM_SIZE}}>
            <Icon name={icon_name} size={icon_size} color={icon_color} fontWeight={'bold'}/>
            <Text style={[STYLES.BLACK, STYLES.RECIPE_LIST_ITEM]}>            
                {item.text}
            </Text>
        </View>
        )
    }

    renderRecipeParallaxHeader = (
        header_height, 
        header_red_overlay_opacity, 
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
                onError={(er) => { console.log('!!!!Err!!:');console.log(er); console.log('END'); }}
                source={{uri: 
                    this.state['img_src']
                }} />
            <Animated.View style={{
                position: 'absolute', top:0, bottom:0, left:0, right:0, 
                height: header_height, 
                // backgroundColor: 'rgb(164, 40, 42)', 
                backgroundColor: MAGIC_RED_COLOR, 
                opacity: header_red_overlay_opacity}} />
            <Animated.View style={{flex: 1}}>
                <Animated.Text style={[
                    STYLES.RECIPE_TITLE, 
                    {
                        fontSize: header_title_size,
                        paddingBottom: header_title_padding_bottom
                    }
                ]}>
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
                    Ingredients:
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
                            What's missing:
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
                Steps:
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
        const HEADER_MAX_HEIGHT = WINDOW_HEIGHT * 30 / 100;
        const HEADER_MIN_HEIGHT = 60;
        const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;
        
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
        
        return (
        <View style={STYLES.CONTAINER}>
            <Animated.ScrollView style={{flex: 1}}
                scrollEventThrottle={16}
                onScroll={Animated.event(
                  [{nativeEvent: {contentOffset: {y: this.state["scrollVertical"]}}}]
                )}>
                <View style={[STYLES.RECIPE_BODY, {paddingTop: HEADER_MAX_HEIGHT}]}>
                    {this.renderRecipeBodyIngredients()}

                    <View style={STYLES.RECIPE_SEPARATOR}></View>                    

                    {this.renderRecipeBodySteps()}
                </View>
            </Animated.ScrollView>
                
            {this.renderRecipeParallaxHeader(
                HEADER_ACTUAL_HEIGHT, 
                HEADER_RED_OVERLAY_OPACITY, 
                HEADER_TITLE_SIZE, 
                HEADER_TITLE_PADDING_BOTTOM,
                HEADER_ELEVATION)}

        </View>
        );
    };
}