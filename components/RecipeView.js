import React, {Component} from 'react';
import {Dimensions, 
    Animated,
    View, 
    Text, 
    FlatList, 
    ScrollView, 
    ImageBackground} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'

const WINDOW_HEIGHT = Dimensions.get('window').height;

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

    renderRecipeListItem = ({item}) => (<Text style={[STYLES.BLACK, STYLES.RECIPE_LIST_ITEM]}>{`\u2022 ${item.text}`}</Text>)

    renderRecipeHeader = () => {
        return (
            null
        );
    }

    renderRecipeBody = () => {
        return (
            null
        );
    }

    // render_parallax() {
    //     return (
    //     <View style={STYLES.CONTAINER}>
    //         <ReactNativeParallaxHeader
    //             headerMinHeight={0}
    //             headerMaxHeight={170}
    //             extraScrollHeight={20}
    //             navbarColor={'rgba(0,0,0,0.5)'}
    //             title={'Parallax Header :p'}
    //             titleStyle={STYLES.RECIPE_TITLE}
    //             backgroundImage={{uri: 
    //                 this.state['img_src']
    //             }}
    //             backgroundImageScale={1.2}
    //             renderNavBar={this.renderRecipeHeader}
    //             renderContent={this.renderRecipeBody}
    //         />
    //     </View>
    //     )
    // }

    render () {
        const HEADER_MAX_HEIGHT = 200;
        const HEADER_MIN_HEIGHT = 80;
        const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;
        
        const HEADER_ACTUAL_HEIGHT = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE],
            outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT]
        });
        const HEADER_IMAGE_OPACITY = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
            outputRange: [1, 1, 0]
        });
        const HEADER_RED_OVERLAY_OPACITY = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
            outputRange: [0, 0, 0.65]
        });
        const HEADER_TITLE_SIZE = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
            outputRange: [30, 30, 24]
        });
        const HEADER_TITLE_PADDING_BOTTOM = this.state["scrollVertical"].interpolate({
            inputRange: [0, HEADER_SCROLL_DISTANCE],
            outputRange: [5, 13]
        });
        
        return (
        <View style={STYLES.CONTAINER}>
            <Animated.ScrollView style={{flex: 1, borderWidth: 1, borderColor: 'red'}}
                scrollEventThrottle={16}
                onScroll={Animated.event(
                  [{nativeEvent: {contentOffset: {y: this.state["scrollVertical"]}}}]
                )}
            >
                <View style={[STYLES.RECIPE_BODY, {paddingTop: HEADER_MAX_HEIGHT}]}>
                    <View style={STYLES.RECIPE_INGREDIENTS_CONTAINER}>
                        <View style={STYLES.RECIPE_INGREDIENTS_ALL_CONTAINER}>
                            <Text style={STYLES.RECIPE_INGREDIENTS_TITLE}>
                                Ingredients:
                            </Text>
                            <FlatList
                                scrollEnabled={false}
                                data={this.state['ingredients_all']}
                                renderItem={this.renderRecipeListItem}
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
                                        renderItem={this.renderRecipeListItem}
                                    />
                                </View>
                            ) : (null)
                        }
                    </View>

                    <View style={STYLES.RECIPE_SEPARATOR}></View>
                    
                    <View style={STYLES.RECIPE_STEPS_CONTAINER}>                       
                        <Text style={STYLES.RECIPE_STEPS_TITLE}>
                            Steps:
                        </Text>
                        <FlatList
                            scrollEnabled={false}
                            data={this.state['steps']}
                            renderItem={this.renderRecipeListItem}
                        />
                    </View>                
                </View>                
            </Animated.ScrollView>

            <Animated.View style={[STYLES.RECIPE_HEAD, {height: HEADER_ACTUAL_HEIGHT}]}>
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
                    height: HEADER_ACTUAL_HEIGHT, 
                    // backgroundColor: 'rgb(164, 40, 42)', 
                    backgroundColor: 'rgb(100,10,10)', 
                    opacity: HEADER_RED_OVERLAY_OPACITY}} />
                <Animated.View style={{flex: 1}}>
                    <Animated.Text style={[
                        STYLES.RECIPE_TITLE, 
                        {
                            fontSize: HEADER_TITLE_SIZE,
                            paddingBottom: HEADER_TITLE_PADDING_BOTTOM
                        }
                    ]}>
                        {this.state['title']}
                    </Animated.Text>
                </Animated.View>
            </Animated.View>

        </View>
        );
    };
}