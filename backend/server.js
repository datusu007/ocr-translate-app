const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const pdfParse = require("pdf-parse");

const { ocrPdf } = require("./ocr");
const { translateText } = require("./translate");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

// thêm function ở đây (trên route)
function cleanText(text) {
    return text
        .replace(/\s+/g, " ")
        .replace(/L\s*A\s*T\s*E\s*X/g, "LATEX")
        .trim();
}

app.post("/upload", upload.single("file"), async (req, res) => {
    try {
        const filePath = req.file.path;

        const dataBuffer = fs.readFileSync(filePath);
        const pdfData = await pdfParse(dataBuffer);

        let text = pdfData.text;

        // fallback sang OCR nếu PDF scan
        if (!text || text.trim().length < 50) {
            console.log("Using OCR...");
            text = await ocrPdf(filePath);
        }

        // 🔥 thêm ở đây
        text = cleanText(text);

        const translated = await translateText(text);

        res.json({
            original: text,
            translated: translated
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

app.listen(3001, () => {
    console.log("Backend running at http://localhost:3001");
});