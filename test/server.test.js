const request = require("supertest");
const expect = require("chai").expect;

process.env.NODE_ENV = "test"; 
// Hakee serverin src-kansiosta
const app = require("../src/server");

describe("HexToRBG ", () => {
	it("responds to the root route", async () => {
		const res = await request(app).get("/");
		expect(res.status).to.equal(200);
		expect(res.text).to.equal("RGB hex muunnin");
	});

	/**
	 * Integration tests for the /hex-to-rgb route
	 */
	describe("GET /hex-to-rgb", () => {
		/**
		 * It should return status 200 with a valid hex color.
		 */
		it("returns status 200 with a valid hex color", async () => {
			const res = await request(app).get("/hex-to-rgb?hex=FF5733");
			expect(res.status).to.equal(200);
		});

		/**
		 * It should return correct RGB values for a valid hex.
		 */
		it("returns correct RGB values for FF5733", async () => {
			const res = await request(app).get("/hex-to-rgb?hex=FF5733");
			expect(res.body).to.deep.equal({ r: 255, g: 87, b: 51 });
		});

		/**
		 * It should handle hex colors with # prefix.
		 */
		it("handles hex colors with # prefix", async () => {
			const res = await request(app).get("/hex-to-rgb?hex=%23FF5733");
			expect(res.status).to.equal(200);
			expect(res.body).to.deep.equal({ r: 255, g: 87, b: 51 });
		});

		/**
		 * It should return correct RGB for white color.
		 */
		it("returns correct RGB for white (FFFFFF)", async () => {
			const res = await request(app).get("/hex-to-rgb?hex=FFFFFF");
			expect(res.body).to.deep.equal({ r: 255, g: 255, b: 255 });
		});

		/**
		 * It should return correct RGB for black color.
		 */
		it("returns correct RGB for black (000000)", async () => {
			const res = await request(app).get("/hex-to-rgb?hex=000000");
			expect(res.body).to.deep.equal({ r: 0, g: 0, b: 0 });
		});

		/**
		 * It should handle lowercase hex values.
		 */
		it("handles lowercase hex values", async () => {
			const res = await request(app).get("/hex-to-rgb?hex=ff5733");
			expect(res.status).to.equal(200);
			expect(res.body).to.deep.equal({ r: 255, g: 87, b: 51 });
		});

		/**
		 * It should return status 400 if hex parameter is missing.
		 */
		it("returns status 400 if hex parameter is missing", async () => {
			const res = await request(app).get("/hex-to-rgb");
			expect(res.status).to.equal(400);
			expect(res.body).to.have.property("error");
		});

		/**
		 * It should return status 400 if hex format is invalid.
		 */
		it("returns status 400 if hex format is invalid", async () => {
			const res = await request(app).get("/hex-to-rgb?hex=GGGGGG");
			expect(res.status).to.equal(400);
			expect(res.body).to.have.property("error");
		});

		/**
		 * It should return status 400 if hex is too short.
		 */
		it("returns status 400 if hex is too short", async () => {
			const res = await request(app).get("/hex-to-rgb?hex=FF57");
			expect(res.status).to.equal(400);
			expect(res.body).to.have.property("error");
		});

		/**
		 * It should return JSON content-type.
		 */
		it("returns JSON content-type", async () => {
			const res = await request(app).get("/hex-to-rgb?hex=FF5733");
			expect(res.type).to.equal("application/json");
		});
	});
});