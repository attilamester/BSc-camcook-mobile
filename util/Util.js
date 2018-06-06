import {AsyncStorage}   from 'react-native'
import I18n             from './i18n/i18n'
import DATABASE         from './database.json';

export function GetDefaultLanguage() {
    return DATABASE.defaultLanguage;
}

export async function GetAppLanguage(callback) {
    let language = await ReadDatabase("language");
   
    if (language == null) {
        // after installation, language was not set, set it to system locale, if it's supported (if not, defaults to DB.default)
        let sysLanguage = GetLanguageFromLocale(I18n.locale);
        await WriteDatabase("language", sysLanguage);
        language = sysLanguage;
    }

    callback(language);
}

export function GetLanguageFromLocale(locale) {
    // ex. en-..., hu-HU
    let language = locale.substring(0, 2);
    return DATABASE.languages.indexOf(language) != -1 ? language : DATABASE.defaultLanguage;
}

export async function ReadDatabase(key, callback) {
    try {
        const value = await AsyncStorage.getItem(key);
        if (callback) {
            callback(value);
        } else {
            return value;
        }
    } catch (error) {
        console.log(error);
        return null;
    }
}

export async function WriteDatabase(key, value) {
    try {
        await AsyncStorage.setItem(key, value);
        return true;
    } catch (error) {
        console.log(error)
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