import React, {Component} from 'react';
import {View, Text, FlatList, Image} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'
import RecipeView from './RecipeView';

export default class RecipeListView extends Component {
    constructor(props) {
        super(props);
        console.log(this.props.recipes.length);
        // Need to add key attr. to each object - required by FlatList
        this.state = {
            'recipes': this.props.recipes.map(
                (recipe) => { recipe["key"] = recipe["title"]; return recipe; }
            )
        };
        console.log(this.state);
    }
    render () {
        return (
            <FlatList
                listKey='1.2'
                contentContainerStyle={{ flexGrow: 1}}
                data={this.state.recipes}
                // pagingEnabled={true}
                // horizontal={false}
                renderItem={
                    ({item}) => (<RecipeView data={item} />)}
            />
        );
    };
}
