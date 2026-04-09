const { fromPath } = require("pdf2pic");
const Tesseract = require("tesseract.js");
const fs = require("fs");
const path = require("path");

const OUTPUT_DIR = "uploads/images";

if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function convertPdfToImages(pdfPath) {
    const options = {
        density: 300,
        saveFilename: "page",
        savePath: OUTPUT_DIR,
        format: "png",
        width: 1654,
        height: 2339
    };

    const convert = fromPath(pdfPath, options);

    const pages = await convert.bulk(-1); // all pages
    return pages.map(p => p.path);
}

async function ocrImage(imagePath) {
    const { data: { text } } = await Tesseract.recognize(
        imagePath,
        "eng",
        {
            logger: m => console.log(m.status)
        }
    );
    return text;
}

async function ocrPdf(pdfPath) {
    const images = await convertPdfToImages(pdfPath);

    let fullText = "";

    for (let img of images) {
        const text = await ocrImage(img);
        fullText += text + "\n";
    }

    return fullText;
}

module.exports = {
    ocrPdf
};