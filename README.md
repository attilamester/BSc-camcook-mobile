# CamCook client usage (for Android devices)

## Method 1: Install pregenerated signed apk to device (~5 minutes):
* Allow installation of apk on device from *Settings &rarr; Security &rarr; Unknown Sources &rarr; Allow installation of apps from unknown sources*
* Copy one of apk/.apk files to your device, depending on its architecture, and open it

## Method 2: Build and deploy app locally to physical device (min. 30 minutes)

* Install the development toolset required for React Native 
    * Node
    * React Native CLI
    * JDK 8 or newer
    * Android development environment

    https://facebook.github.io/react-native/docs/getting-started.html:
* Install project dependencies:
```bash
npm install
```
* Deploy app on physically connected device

    https://facebook.github.io/react-native/docs/running-on-device.html

