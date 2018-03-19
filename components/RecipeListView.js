import React, {Component} from 'react';
import {View, Text, FlatList} from 'react-native';
import {Button} from 'react-native-material-ui';
import STYLES from '../styles/Style'
import RecipeView from './RecipeView';

export default class RecipeListView extends Component {
    constructor(props) {
        super(props);
        
        // Need to add key attr. to each object - required by FlatList
        this.state = {'recipes': this.props.recipes.map(
            (recipe) => { recipe["key"] = recipe["title"]; return recipe; }
        )};
        // console.log("=== Rendering list view ======");
        // for (var key in this.state.recipes[0]) {
        //     console.log(key, this.state.recipes[0][key]);
        // }
        // console.log(typeof this.props.recipes)
        // for (var key in this.props.recipes) {
        //     console.log(key, this.props.recipes[key]);
        // }
        // console.log(this.state.recipes[0]["title"]);

    }
    render () {
        return (
            <FlatList
                
                data={this.state.recipes}
                // horizontal={true}
                // numColumns={3}
                // style={{flex:1}}
                pagingEnabled={true}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                renderItem={
                    ({item}) => (<RecipeView data={item} />)}
            />
            // <View style={STYLES.CONTAINER}>
            //     <Text>
            //         Nas
            //         {JSON.stringify(this.props.recipes[0])}
            //     </Text>
            // </View>
        );
    };
}
