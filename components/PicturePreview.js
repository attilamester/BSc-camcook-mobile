import React, {Component} from 'react';
import {View, Image} from 'react-native';
import {Button, Icon} from 'react-native-material-ui';
import Loading from './Loading';
import STYLES from '../styles/Style'

export default class PicturePreview extends Component {
    render () {
        let loading = (!this.props.loading) ? null : <Loading />
        return (
            <View>
            <View style={{flex: 1, justifyContent: 'flex-end', alignItems: 'center'}}>
                <Image source={{uri: this.props.path}} style={STYLES.PREVIEW} />
                <View style={{flex: 1, flexDirection: 'row', position: 'absolute', bottom: 0}}>
                    <Button primary style={{container: STYLES.BUTTON_CONTAINER, text: {color: 'white'}}}
                        text="Cancel" icon="delete" onPress={this.props.onCancelMethod} />
                    <Button primary style={{container: STYLES.BUTTON_CONTAINER, text: {color: 'white'}}}
                        text="Upload" icon="check-circle" onPress={this.props.onSendMethod} />
                </View>
            </View>
            {loading}
            </View>
        );
    };
}
