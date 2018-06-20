import React, {Component}               from 'react';
import {View, Text}                     from 'react-native';
import {STYLES, STYLE_CONSTANTS}                         from '../../styles/Style'
import NavigationBar                    from '../util/NavigationBar'
import DEFAULT_RECIPES                  from '../../util/default_recipes.json';
import ResultView                       from '../recipes/ResultView';
import Loading                          from '../util/Loading';
import I18n                             from '../../util/i18n/i18n';
import Icon                             from 'react-native-vector-icons/MaterialIcons';

export default class AboutScreen extends Component {

    constructor(props) {
        super(props);
        
        this.state = {loading: true};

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
                    hamburgerColor={STYLE_CONSTANTS.MAGIC_RED_COLOR}
                    />
                {this.state.loading ?
                    (<Loading />) :
                    (this._renderAbout())
                }
            </View>
        );
    }

    _renderAbout = () => (
        <View style={{flex: 1, width: '100%', paddingTop: STYLE_CONSTANTS.NAV_HEIGHT, paddingHorizontal: 20}}>
            {this._renderItem("", I18n.t('about.project') + ", 2018")}
            {this._renderItem("", I18n.t('about.university'))}
            {this._renderItem(I18n.t('about.dev'), "Mester Attila")}
            {this._renderItem(I18n.t('about.supervisor'), "dr. Bodó Zalán" + ", " + I18n.t('about.profTitle'))}
        </View>
    )

    _renderItem = (key, value) => (
        <View style={{flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center'}}>
            <Icon name="chevron-right" size={27} color={STYLE_CONSTANTS.MAGIC_RED_COLOR} fontWeight={'bold'}/>
            <Text style={{color: STYLE_CONSTANTS.MAGIC_RED_COLOR}}>
                {key}{key != '' ? ': ' : ''}
            </Text>
            <Text style={[STYLES.BLACK, {fontStyle: 'italic'}]}>
                {value}
            </Text>
        </View>
    )
};