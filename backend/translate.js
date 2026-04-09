const axios = require("axios");

async function translateText(text) {
    // validate input
    if (!text || text.length < 10) {
        return "[EMPTY TEXT]";
    }

    try {
        const res = await axios.post("http://localhost:5000/translate", {
            text: text
        });

        return res.data.translated;

    } catch (err) {
        console.error("Translate error:", err.message);
        return "[TRANSLATE ERROR]";
    }
}

module.exports = {
    translateText
};