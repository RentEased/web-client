import {getConfig} from "reshaped/config/postcss";

const config = getConfig({themeMediaCSSPath: "media.css"})
config.plugins["@tailwindcss/postcss"] = {}
export default config