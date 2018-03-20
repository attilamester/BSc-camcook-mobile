import React, {Component} from 'react';
import {View, Text, FlatList, Image} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'
import SegmentationPreview from './SegmentationPreview'
import RecipeListView from './RecipeListView';

export default class ResultView extends Component {
    constructor(props) {
        super(props);
        // Need to add key attr. to each object - required by FlatList
        this.state = {
            pages: [
            {
                'key': 'preview',
                'base64_segmented_img': this.props.base64_segmented_img
            }, {
                'key': 'recipes',
                'recipes': this.props.recipes.map(
                    (recipe) => { recipe["key"] = recipe["title"]; return recipe; })
            }]
        };
    }
    render () {
        return (
            <FlatList
                listKey='1'
                contentContainerStyle={{ flexGrow: 1}}
                data={this.state.pages}
                pagingEnabled={true}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                renderItem={
                    ({item}) => (item.key == "preview" ? <SegmentationPreview /> : <RecipeListView recipes={item.recipes} />)}
            />
        );
    };
}
