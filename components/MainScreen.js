import React, { Component }         from 'react';
import {
    Platform,
    Text,
    View,
    Alert,
    Dimensions
} from 'react-native';
import { ThemeProvider, Button }    from 'react-native-material-ui';
import Camera                       from 'react-native-camera';
import ImagePicker                  from 'react-native-image-crop-picker';
import CaptureButton                from './take_picture/CaptureButton';
import PicturePreview               from './take_picture/PicturePreview';
import ResultView                   from './recipes/ResultView';
import Icon                         from 'react-native-vector-icons/MaterialIcons';
import {STYLES, 
    MAGIC_RED_COLOR, 
    MAGIC_RED_COLOR_HEX,
    MAGIC_BLACK_OVERLAY}            from '../styles/Style'
import NavigationBar                from './util/NavigationBar'
import Loading                      from './util/Loading'
import {ResolveLanguage, 
    ReadDatabase}                   from '../util/Util'
import {SERVER_URL, CROP_SIZE, UPLOAD_IMAGE_NAME} from '../util/Config';

import DEFAULT_RECIPES from '../util/default_recipes.json';

const ACTION = {
    CAMERA: 1,
    PICTURE_PREVIEW: 2,
    LOADING: 3,
    ERROR: 6,
    NONE: 42,
    RESULT_ARRIVED: 5,
};

var LANG = ResolveLanguage("hu");
var previousState = null;

export default class MainScreen extends Component {
    /**
     * For DrawerNavigator
     */
    static navigationOptions = {
        drawerLabel: LANG.drawerLabel.main,
        drawerIcon: ({tintColor}) => (
            <Icon name="home" size={27} color={tintColor}/>
        ),
      };
    
    constructor() {
        super();
        
        console.log("=== Main Scr. const ===");
        
        this.state = previousState ? previousState : {
            action: ACTION.CAMERA,
            imagePath: '',
            base64_segmented_img: '',
            recipes: [],
            delayCameraLoading: true,
        };
    }

    componentDidMount = () => {
        // this.doSend();
        this.setState({
            base64_segmented_img: DEFAULT_RECIPES["base64_segmented_img"],
            detected_objects: DEFAULT_RECIPES["detected_objects"],
            recipes: DEFAULT_RECIPES["recipes"],
            // action: ACTION.RESULT_ARRIVED,
        });
        // this.props.navigation.navigate('DrawerOpen');
        setTimeout(() => {
            this.setState({delayCameraLoading: false});
        }, 500);
    }

    componentWillUnmount = () => {
        previousState = this.state;
        previousState.delayCameraLoading = true;
    }

    handleError = (error) => {
        console.log(error);
        this.setState({ action: ACTION.ERROR });
    }

    capture = () => {
        this.camera.capture()
            .then((data) => {
                
                // this.setState({ imagePath: data.path, action: ACTION.NONE });
                // ImagePicker.openCropper({
                //     path: this.state.imagePath,
                //     width:  Math.floor(Dimensions.get('window').width),
                //     height: Math.floor(Dimensions.get('window').height),
                //     cropperToolbarTitle: 'Edit Your Fridge',
                //     cropperToolbarColor: MAGIC_RED_COLOR_HEX,
                //     disableCropperColorSetters: false, 
                //     showCropGuidelines: false,
                //     freeStyleCropEnabled: true,
                //     hideBottomControls: true,
                //     enableRotationGesture: true,
                //     })
                //     .then((data) => {
                //         console.log("PATH:");
                //         console.log(data.path);
                //         this.setState({
                //             imagePath: data.path,
                //             action: ACTION.PICTURE_PREVIEW,
                //         });
                //     })
                //     .catch(err => {
                //         this.setState({action: ACTION.CAMERA });
                //     });

                this.setState({
                    imagePath: data.path,
                    action: ACTION.PICTURE_PREVIEW,
                });

            })
            .catch((err) => { this.handleError(err) });
    }

    cancelSend = () => {
        this.setState({action: ACTION.CAMERA});
    }

    doSend = () => {
        this.setState({action: ACTION.NONE});

        const data = new FormData();
        data.append(UPLOAD_IMAGE_NAME, {
            uri: this.state.imagePath,
            type: 'image/jpeg',
            name: UPLOAD_IMAGE_NAME
        });
        
        fetch(SERVER_URL, {
            method: 'post',
            body: data,
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'multipart/form-data',
            }
        })
        .then(response => {
            console.log("=== Response ===")
            // console.log(response)
            console.log("================")
            // data = JSON.parse(response["_bodyInit"])
            // console.log(data["recipes"])
            
            this.setState({
                action: ACTION.RESULT_ARRIVED, 
                recipes:                data["recipes"],
                base64_segmented_img:   data["base64_segmented_img"],
                detected_objects:       data["detected_objects"]
            });
        })
        .catch((err) => {
            console.log(err)
            // Alert.alert("Something went wrong", "Check yout internet connection and try again.");
            // this.setState({action: ACTION.CAMERA});

            Alert.alert("Network failure", "Showing results for default scenario.");
            this.setState({action: ACTION.RESULT_ARRIVED});
        });
    }

    getNavBarStyle = () => {
        switch (this.state.action) {
            default:            return {};
            case ACTION.CAMERA: 
            case ACTION.PICTURE_PREVIEW: return {
                backgroundColor: MAGIC_BLACK_OVERLAY
            };
        }
    }

    getHamburgerColor = () => {
        switch (this.state.action) {
            default:                    return 'white';
            case ACTION.CAMERA:         return MAGIC_RED_COLOR;
            case ACTION.PICTURE_PREVIEW:return MAGIC_RED_COLOR;
            case ACTION.RESULT_ARRIVED: return 'white';
        }
    }

    getComponent = () => {
        switch (this.state.action) {
            case ACTION.CAMERA:
                return (
                    <View style={{flex:1, width: '100%'}}>
                    {
                        this.state.delayCameraLoading ? (<Loading />) :
                        (
                        <Camera
                            ref={(camera) => { this.camera = camera; }}
                            style={STYLES.CAMERA_VIEW}
                            aspect={Camera.constants.Aspect.fill}>
                        </Camera>
                        )
                    }
                        <CaptureButton onClickMethod={this.capture} />
                    </View>
                );

            case ACTION.NONE:
                return (null);

            case ACTION.PICTURE_PREVIEW:
                return (
                    <PicturePreview 
                        path={this.state.imagePath} 
                        onSendMethod={this.doSend}
                        onCancelMethod={this.cancelSend}
                        loading={false}/>
                );
            
            case ACTION.LOADING:
                return (
                    <PicturePreview 
                        path={this.state.imagePath} 
                        onSendMethod={this.doSend}
                        onCancelMethod={this.cancelSend} 
                        loading={true}/>
                );

            case ACTION.ERROR:
                return (<Text style={{ color: 'gray' }}>Something went wrong. Please restart the app.</Text>);
            
            case ACTION.RESULT_ARRIVED:
                return (<ResultView
                            base64_segmented_img={this.state.base64_segmented_img}
                            detected_objects={this.state.detected_objects}
                            recipes={this.state.recipes}
                            lang="hu" />)

            }
    }

    render() {
        return (
            <View style={STYLES.CONTAINER}>
                <NavigationBar
                    onClickMethod={() => this.props.navigation.navigate('DrawerOpen')}
                    navBarStyle={this.getNavBarStyle()}
                    hamburgerColor={this.getHamburgerColor()}
                    />
                {this.getComponent()}
            </View>
        );
    }
}
