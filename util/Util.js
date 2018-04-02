import {AsyncStorage} from 'react-native'

export function ResolveLanguage(language_code) {
    switch (language_code) {
        case "hu": return require("./language/hu.json");
        case "en": return require("./language/en.json");
    }
}

export async function ReadDatabase(key) {
    try {
        const value = await AsyncStorage.getItem(key, (e, r) => {
            // console.log("promise");
            // console.log(e);
            // console.log(r);
        });
        // const keys = await AsyncStorage.getAllKeys();
        // console.log("keys");
        // console.log(keys);
        return value;
    } catch (error) {
        return null;
    }
}

export async function WriteDatabase(key, value) {
    try {
        await AsyncStorage.setItem(key, value);
        return true;
    } catch (error) {
        return false;
    }
}

export async function MultiWriteDatabase(list_of_key_value_list) {
    try {
        await AsyncStorage.multiSet(list_of_key_value_list);
        return true;
    } catch (error) {
        return false;
    }
}