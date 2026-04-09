import React, { useState } from "react";
import { uploadFile } from "./api";

function App() {
    const [file, setFile] = useState(null);
    const [result, setResult] = useState(null);

    const handleUpload = async () => {
        if (!file) return;

        const res = await uploadFile(file);
        setResult(res.data);
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>OCR + Translate PDF</h2>

            <input type="file" onChange={(e) => setFile(e.target.files[0])} />
            <button onClick={handleUpload}>Upload</button>

            {result && (
                <div>
                    <h3>Original</h3>
                    <pre>{result.original}</pre>

                    <h3>Translated</h3>
                    <pre>{result.translated}</pre>
                </div>
            )}
        </div>
    );
}

export default App;