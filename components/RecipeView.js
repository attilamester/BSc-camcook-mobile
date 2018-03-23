import React, {Component} from 'react';
import {Dimensions, View, Text, FlatList, ScrollView, ImageBackground} from 'react-native';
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
        };
        console.log('=== Rendering Recipe ===');
        console.log(this.state);
    }

    componentDidMount = () => {
    }

    renderRecipeListItem = ({item}) => (<Text style={[STYLES.BLACK, STYLES.RECIPE_LIST_ITEM]}>{`\u2022 ${item.text}`}</Text>)

    render () {
        return (
            <View style={STYLES.CONTAINER}>
                <ImageBackground style={STYLES.RECIPE_HEAD}
                    // resizeMethod='resize'
                    onError={(er) => { console.log('Edd:');console.log(er); console.log('END'); }}
                    
                    source={{uri: 
                        this.state['img_src']
                    }}>
                    <Text style={STYLES.RECIPE_TITLE}>
                        {this.state['title']}
                    </Text>
                </ImageBackground>

                <View style={STYLES.RECIPE_SEPARATOR}></View>

                <View style={STYLES.RECIPE_BODY}>

                    <View style={STYLES.RECIPE_INGREDIENTS_CONTAINER}>
                        <View style={STYLES.RECIPE_INGREDIENTS_ALL_CONTAINER}>
                            <Text style={STYLES.RECIPE_INGREDIENTS_TITLE}>
                                Ingredients:
                            </Text>
                            <FlatList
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
                                        data={this.state['ingredients_missing']}
                                        renderItem={this.renderRecipeListItem}
                                    />
                                </View>
                            ) : (null)
                        }
                    </View>

                    <View style={STYLES.RECIPE_SEPARATOR}></View>
                    
                    <View style={STYLES.RECIPE_STEPS_CONTAINER}>
                        <ScrollView 
                            style={{flex: 1}}
                        >
                        {/* style={{height: WINDOW_HEIGHT * 0.444}} */}
                        
                        <Text style={STYLES.RECIPE_STEPS_TITLE}>
                            Steps:
                        </Text>
                        {/* ScrollView hack: need to set height absolutely.
                        This 0.444 comes from flex calculation: 0.66 * 0.66, parent items flex properties. */}
                        
                        <FlatList
                            style={{flex: 1}}
                            scrollEnabled={false}
                            data={this.state['steps']}
                            renderItem={this.renderRecipeListItem}
                        />
                        
                        
                        </ScrollView>
                    </View>                
                </View>                
            </View>
        );
    };
}