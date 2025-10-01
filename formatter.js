// jsonFormatter.js
const fs = require("fs");
const path = require("path");

const inputFile = process.argv[2];

if (!inputFile) {
  console.log("Usage: node jsonFormatter.js <file.json>");
  process.exit(1);
}

const outputFile = path.basename(inputFile, ".json") + ".pretty.json";

// Read JSON file
fs.readFile(inputFile, "utf8", (err, data) => {
  if (err) {
    console.error("❌ Error reading file:", err);
    return;
  }

  try {
    const parsed = JSON.parse(data);
    const pretty = JSON.stringify(parsed, null, 2); // 2 spaces indent

    fs.writeFileSync(outputFile, pretty);
    console.log(`✅ Pretty JSON saved as: ${outputFile}`);
  } catch (err) {
    console.error("❌ Invalid JSON:", err.message);
  }
});
