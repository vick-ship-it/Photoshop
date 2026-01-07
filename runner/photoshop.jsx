#target photoshop

function main() {
    try {
        alert("JSX STARTED");

        var data = JSON.parse($.getenv("JOB_DATA"));

        var psdFile = new File(data.psdPath);
        if (!psdFile.exists) {
            alert("PSD NOT FOUND");
            throw new Error("PSD not found");
        }

        var doc = app.open(psdFile);

        var output = new File(data.outputPath);
        var opts = new ExportOptionsSaveForWeb();
        opts.format = SaveDocumentType.PNG;
        opts.PNG8 = false;
        opts.quality = 100;

        doc.exportDocument(output, ExportType.SAVEFORWEB, opts);
        doc.close(SaveOptions.DONOTSAVECHANGES);

        alert("EXPORT DONE");
    } catch (e) {
        alert("ERROR: " + e.message);
    }
}

main();
