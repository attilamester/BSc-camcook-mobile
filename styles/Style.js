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
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        flex: 1,
        height: 60,
    },

    // =================================
    PREVIEW_BOTTOM_TEXT_CONTAINER: {
        flex: 1,
        flexGrow: 1,
        height: '100%',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 10,
    },
    PREVIEW_BOTTOM_TEXT: {
        color: 'white',
        textShadowOffset: {width: 1, height: 1},
        textShadowColor: 'black',
        textShadowRadius: 2,

        fontWeight: 'bold',
        fontFamily: 'serif',
        fontSize: 24,
    },

    // =================================
    RECIPE_HEAD: {
        // flex: 1,
        // alignSelf: 'stretch',
        // borderBottomWidth:1,
        // borderBottomColor: 'rgb(230,230,230)',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        overflow: 'hidden',
    },
    RECIPE_HEAD_IMAGE: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        width: null,
        resizeMode: 'cover',
    },
    RECIPE_BODY: {
        flex: 1,
        width:'100%',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
   
    RECIPE_SEPARATOR: {
        width: '100%',
        height: 10,
        backgroundColor: 'rgb(220, 220, 220)',
    },

    RECIPE_TITLE: {
        position: 'absolute',
        left: 0,
        bottom: 0,
        paddingBottom: 5,
        paddingLeft: 10,

        color: 'white',
        textShadowOffset: {width: 1, height: 1},
        textShadowColor: 'black',
        textShadowRadius: 2,

        fontWeight: 'bold',
        fontFamily: 'serif',
        fontSize: 30,     
    },

    RECIPE_INGREDIENTS_CONTAINER: {
        // flex: 1,
        flexDirection: 'row',
        padding: 10,        
    },
    RECIPE_INGREDIENTS_ALL_CONTAINER: {
        flex: 1  
    },
    RECIPE_INGREDIENTS_MISSING_CONTAINER: {
        flex: 1,
    },
    RECIPE_INGREDIENTS_TITLE: {
        fontFamily: 'serif',
        color: 'black',
        fontSize: 20,
    },
    RECIPE_LIST_ITEM: {
        fontSize: 18,
    },


    RECIPE_STEPS_CONTAINER: {
        flex: 3,
        padding: 10,
        paddingBottom: 30,
    },

    RECIPE_STEPS_TITLE: {
        fontFamily: 'serif',
        color: 'black',
        fontSize: 20,
    },
    // =================================
    // Classes for Text components
    BLACK: {
        color: 'black',
    }
});