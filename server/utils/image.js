const path = require("path");

function getFilepath(file) {
  if (!file) return null;

  const folder = path.basename(path.dirname(file.path));
  const filename = path.basename(file.path);

  return `${folder}/${filename}`;
}



module.exports = {
     getFilepath,
}