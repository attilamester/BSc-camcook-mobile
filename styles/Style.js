import {StyleSheet, Dimensions} from 'react-native';

export const STYLE_CONSTANTS = {
    CAPTURE_BUTTON_COLOR: 'white',
    MAGIC_RED_COLOR: 'rgb(90, 5, 5)',
    MAGIC_GREEN_COLOR: 'rgb(5, 90, 5)',
    MAGIC_BLACK_OVERLAY: 'rgba(0, 0, 0, 0.75)',
    NAV_HEIGHT: 60,
    SIDE_BAR_ITEM_HEIGHT: 54,
    SIDE_BAR_FONT_SIZE: 14,
    WINDOW: {
        HEIGHT: Dimensions.get('window').height,
        WIDTH: Dimensions.get('window').width
    }
}; 
export const STYLES = StyleSheet.create({
    CONTAINER: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: STYLE_CONSTANTS.WINDOW.HEIGHT,
        width: STYLE_CONSTANTS.WINDOW.WIDTH,
    },
    NAVIGATION_BAR: {
        position: 'absolute',
        zIndex: 100,
        top:  0,
        left: 0,
        right:0,
        width: '100%',
        height: STYLE_CONSTANTS.NAV_HEIGHT,
        backgroundColor: 'rgba(0, 0, 0, 0)'
    },

    // =================================
    // Camera View
    // =================================

    CAMERA_VIEW: {
        flex: 1,
        width: '100%',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },

    PREVIEW: {
        flex: 1,
        height: STYLE_CONSTANTS.WINDOW.HEIGHT,
        width:  STYLE_CONSTANTS.WINDOW.WIDTH,
    },
    BUTTON_CONTAINER: {
        width: 65,
        height: 60,
    },

    PREVIEW_BUTTON_CONTAINER: {
        flex: 1,
        height: 60, 
    },
    // =================================
    // Preview capture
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
    // Display recipes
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
   
    CONTENT_SEPARATOR: {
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
    },

    // =================================
    // Settings
    // =================================

    SETTINGS_LABEL: {
        fontFamily: 'serif',
        color: STYLE_CONSTANTS.MAGIC_RED_COLOR,
        fontSize: 20,
    }
});