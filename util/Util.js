import {AsyncStorage} from 'react-native'
import DATABASE       from './database.json';

export function GetDefaultLanguage() {
    return DATABASE.defaultLanguage;
}

export async function GetAppLanguage(callback) {
    let language = await ReadDatabase("language");
    language = DATABASE.languages.indexOf(language) != -1 ? language : DATABASE.defaultLanguage;
    callback(language);
}

export function GetLanguageFromLocale(locale) {
    // ex. en-..., hu-HU
    let language = locale.substring(0, 2);
    return DATABASE.languages.indexOf(language) != -1 ? language : DATABASE.defaultLanguage;
}

export async function ReadDatabase(key) {
    try {
        const value = await AsyncStorage.getItem(key);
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