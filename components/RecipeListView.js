import React, {Component} from 'react';
import {View, Text, FlatList, Image} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'
import RecipeView from './RecipeView';

export default class RecipeListView extends Component {
    constructor(props) {
        super(props);
        
        // Need to add key attr. to each object - required by FlatList
        this.state = {
            'base64_segmented_img': this.props.base64_segmented_img,
            'recipes': this.props.recipes.map(
                (recipe) => { recipe["key"] = recipe["title"]; return recipe; }
        )};
        console.log(this.state.base64_segmented_img);
    }
    render () {
        return (
            // <FlatList
            //     data={this.state.recipes}
            //     pagingEnabled={true}
            //     horizontal={true}
            //     showsHorizontalScrollIndicator={false}
            //     renderItem={
            //         ({item}) => (<RecipeView data={item} />)}
            // />
            <Image style={{
                // width: 100, 
                // height: 100, 
                // resizeMode: Image.resizeMode.contain, 
                // borderWidth: 1, 
                // borderColor: 'red'
                flex: 1,
                alignSelf: 'stretch'
                }} 
                source={{uri: 'data:image/png;base64,' + this.state.base64_segmented_img}}/>
            // This works
            // <Image source={{uri: 'https://facebook.github.io/react/logo-og.png'}}
            //      style={{flex: 1,
            //         alignSelf: 'stretch'}} />
        );
    };
}
