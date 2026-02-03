const { expect } = require("chai");
const { hexToRgb } = require("../src/hexToRGB");

describe("hexRGB.js", () => {

  describe("hexToRgb()", () => {
    it("should convert hex color without # to RGB", () => {
      const result = hexToRgb("FF5733");
      expect(result).to.deep.equal({ r: 255, g: 87, b: 51 });
    });

    it("should convert hex color with # to RGB", () => {
      const result = hexToRgb("#FF5733");
      expect(result).to.deep.equal({ r: 255, g: 87, b: 51 });
    });

    it("should handle lowercase hex values", () => {
      const result = hexToRgb("ff5733");
      expect(result).to.deep.equal({ r: 255, g: 87, b: 51 });
    });

    it("should handle mixed case hex values", () => {
      const result = hexToRgb("#FfAb12");
      expect(result).to.deep.equal({ r: 255, g: 171, b: 18 });
    });

    it("should convert pure black to RGB(0, 0, 0)", () => {
      const result = hexToRgb("000000");
      expect(result).to.deep.equal({ r: 0, g: 0, b: 0 });
    });

    it("should convert pure white to RGB(255, 255, 255)", () => {
      const result = hexToRgb("#FFFFFF");
      expect(result).to.deep.equal({ r: 255, g: 255, b: 255 });
    });

    it("should throw an error if input is not a string", () => {
      expect(() => hexToRgb(123)).to.throw("Input must be a string");
    });

    it("should throw an error if hex format is invalid (too short)", () => {
      expect(() => hexToRgb("FF57")).to.throw("Invalid hex color format");
    });

    it("should throw an error if hex format is invalid (too long)", () => {
      expect(() => hexToRgb("FF5733AA")).to.throw("Invalid hex color format");
    });

    it("should throw an error if hex contains invalid characters", () => {
      expect(() => hexToRgb("GGGGGG")).to.throw("Invalid hex color format");
    });

    it("should throw an error if hex is empty", () => {
      expect(() => hexToRgb("")).to.throw("Invalid hex color format");
    });

    it("should throw an error if only # is provided", () => {
      expect(() => hexToRgb("#")).to.throw("Invalid hex color format");
    });
  });
});