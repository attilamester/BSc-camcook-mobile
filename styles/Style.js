import {StyleSheet, Dimensions} from 'react-native';

export default STYLES = StyleSheet.create({
    CONTAINER: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: Dimensions.get('window').height,
        width: Dimensions.get('window').width,
    },
    CAMERA_VIEW: {
        flex: 1,
        width: '100%',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },

    PREVIEW: {
        flex: 5,
        height: Dimensions.get('window').height,
        width:  Dimensions.get('window').width,
    },
    BUTTON_CONTAINER: {
        backgroundColor: 'rgba(0,0,0,0.5)',
        flex: 1,
        height: 60,
    },
});