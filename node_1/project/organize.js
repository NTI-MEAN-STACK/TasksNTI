const fs = require("fs").promises;
const path = require("path");

async function organizeFiles() {
  try {
    const currentDirectory = __dirname;

    const files = await fs.readdir(currentDirectory, { withFileTypes: true });

    for (const file of files) {
      // Skip directories
      if (file.isDirectory()) {
        continue;
      }

      const fileName = file.name;

      // Skip the organizer script itself
      if (fileName === "organize.js") {
        continue;
      }

      const extension = path.extname(fileName);

      // Handle files without extensions
      const folderName = extension
        ? extension.slice(1).toUpperCase()
        : "NO_EXTENSION";

      const sourcePath = path.join(currentDirectory, fileName);

      const destinationFolder = path.join(currentDirectory, folderName);

      const destinationPath = path.join(destinationFolder, fileName);

      // Create folder if it does not exist
      await fs.mkdir(destinationFolder, {
        recursive: true,
      });

      // Move file
      await fs.rename(sourcePath, destinationPath);

      console.log(`${fileName} moved to ${folderName}`);
    }

    console.log("Files organized successfully!");
  } catch (error) {
    console.error("Error:", error.message);
  }
}

organizeFiles();
