import I18n     from 'react-native-i18n';
import en       from './locales/en';
import hu       from './locales/hu';
import DATABASE from '../database.json'

// If detected locale on system is not supported, locale will fall back to EN
// TLDR: default will be EN
I18n.fallbacks     = true;
I18n.defaultLocale = DATABASE.defaultLanguage;
I18n.translations  = {en, hu};

export default I18n;