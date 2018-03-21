import React, {Component} from 'react';
import {View, Text, FlatList, ImageBackground} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'

export default class RecipeView extends Component {
    constructor(props) {
        super(props);
        this.state = this.props.data;
    }

    componentDidMount = () => {
    }

    renderIngredient = ({ingredient}) => {
        console.log("Na");
        console.log(ingredient);
        return <Text />;
        if (this.state["ingredients_missing"] != null && this.state["ingredients_missing"].indexOf(ingredient) != -1) {
            return (<Text> {ingredient.text} van</Text>);
        } else {
            return (<Text> {ingredient.text} missing</Text>);
        }
    }

    render () {
        return (
            <View style={STYLES.CONTAINER}>
                <ImageBackground style={STYLES.RECIPE_HEAD}
                    // resizeMethod="resize"
                    onError={(er) => { console.log("Edd:");console.log(er); console.log("END"); }}
                    
                    source={{uri: 
                        this.state["img_src"]
                    }}>
                    <Text style={STYLES.RECIPE_TITLE}>
                        {this.state["title"]}
                    </Text>
                </ImageBackground>

                <View style={STYLES.RECIPE_BODY}>

                    <View style={STYLES.RECIPE_INGREDIENTS_CONTAINER}>
                        <Text style={STYLES.RECIPE_INGREDIENTS_TITLE}>
                            Hozzávalók:
                        </Text>
                        <FlatList
                            data={this.state["ingredients_all"].map(ingr => ({key: ingr, text: ingr}))}
                            renderItem={this.renderIngredient}
                        />
                    </View>
                </View>
            </View>
        );
    };
}