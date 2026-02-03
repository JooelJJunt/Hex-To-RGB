function hexToRgb(hex) {
    if (typeof hex !== "string") {
        throw new Error ("Input must be a string")
    }
    const hexRegex = /^#?([a-fA-F0-9]{6})$/;
  
    const match = hex.match(hexRegex);
  
    if (!match) {
        throw new Error("Invalid hex color format");
    }

  const hexCode = match[1];
    const r = parseInt(hexCode.substring(0, 2), 16);
    const g = parseInt(hexCode.substring(2, 4), 16);
    const b = parseInt(hexCode.substring(4, 6), 16);
    

    return {r, g, b};
}

module.exports = {hexToRgb};