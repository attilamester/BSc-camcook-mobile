import React, {Component}   from 'react';
import {View, Image}        from 'react-native';
import {Button, Icon}       from 'react-native-material-ui';
import Loading              from '../util/Loading';
import {STYLES,
    MAGIC_BLACK_OVERLAY,
    MAGIC_RED_COLOR,
    MAGIC_GREEN_COLOR}      from '../../styles/Style'

export default class PicturePreview extends Component {
    render () {
        let loading = (!this.props.loading) ? null : <Loading />
        return (
            <View style={{flex: 1, width: '100%', height: '100%'}}>
            <View style={{flex: 1, justifyContent: 'flex-end', alignItems: 'center', backgroundColor: MAGIC_BLACK_OVERLAY}}>
                <Image source={{uri: this.props.path}} style={STYLES.PREVIEW} resizeMode="contain"/>
                <View style={{flex: 1, width: '100%', flexDirection: 'row', position: 'absolute', bottom: 0, backgroundColor: MAGIC_BLACK_OVERLAY}}>
                    <Button primary style={{container: STYLES.PREVIEW_BUTTON_CONTAINER, text: {color: MAGIC_RED_COLOR}}}
                        text="Cancel" icon="delete" onPress={this.props.onCancelMethod} />
                    <Button primary style={{container: STYLES.PREVIEW_BUTTON_CONTAINER, text: {color: MAGIC_GREEN_COLOR}}}
                        text="Upload" icon="check-circle" onPress={this.props.onSendMethod} />
                </View>
            </View>
            {loading}
            </View>
        );
    };
}
