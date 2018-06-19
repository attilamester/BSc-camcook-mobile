import React, {Component}               from 'react';
import {View, Text}                     from 'react-native';
import {STYLES}                         from '../../styles/Style'
import NavigationBar                    from '../util/NavigationBar'
import DEFAULT_RECIPES                  from '../../util/default_recipes.json';
import ResultView                       from '../recipes/ResultView';
import Loading                          from '../util/Loading';

export default class SampleScreen extends Component {

    constructor(props) {
        super(props);
        
        this.state = {
            loading: true,
            base64_segmented_img: DEFAULT_RECIPES["base64_segmented_img"],
            detected_objects: DEFAULT_RECIPES["detected_objects"],
            recipes: DEFAULT_RECIPES["recipes"],
        };

        setTimeout(() => {
            this.setState({loading: false});
        }, 500);
    }

    render () {
        return (
            <View style={STYLES.CONTAINER}>
                <NavigationBar
                    onClickMethod={() => this.props.navigation.navigate('DrawerOpen')}
                    navBarStyle={{}}
                    hamburgerColor={'white'}
                    />
                {this.state.loading ?
                    (<Loading />) :
                    (<ResultView
                        time={'sample'}
                        base64_segmented_img={this.state.base64_segmented_img}
                        detected_objects={this.state.detected_objects}
                        navigation={this.props.navigation}
                        recipes={this.state.recipes}
                    />)
                }
            </View>
        );
    }
};