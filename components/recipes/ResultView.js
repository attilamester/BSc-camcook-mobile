import React, {Component}               from 'react';
import {View, Text, FlatList, Image}    from 'react-native';
import {Button}                         from 'react-native-material-ui';
import {STYLES}                         from '../../styles/Style'
import SegmentationPreview              from './SegmentationPreview'
import RecipeView                       from './RecipeView';



export default class ResultView extends Component {
    constructor(props) {
        super(props);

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
        pages = pages.concat(this.props.recipes.map(
            (recipe) => { recipe["key"] = recipe["title"]; return recipe; })
        );
        
        this.state = {
            "recipes": this.props.recipes,
            "pages": pages
        };
    }

    renderPreviewOrRecipe = ({item}) => (
        item.key == preview_page_id ? 
            <SegmentationPreview lang={this.props.lang} {...item} recipe_no={this.state.recipes.length}/> :
            <RecipeView          lang={this.props.lang} data={item} />)

    render () {
        console.log("== Rendering ResultView ==");
        return (
            <FlatList
                removeClippedSubviews={false} 
                scrollEventThrottle={0}
                data={this.state.pages}
                pagingEnabled={true}
                horizontal={true}
                showsHorizontalScrollIndicator={true}
                renderItem={this.renderPreviewOrRecipe}
            />
        );
    };
}
