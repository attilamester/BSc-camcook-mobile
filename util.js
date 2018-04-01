export function ResolveLanguage(language_code) {
    switch (language_code) {
        case "hu": return require("./language/hu.json");
        case "en": return require("./language/en.json");
    }
}