import { hashPassword, verifyPassword } from "../utils/hash.util";

// ส่วนของการเช็ค password
describe("hashPassword / verifyPassword", () => {
    const password = "Biw12354:#@__";
    // test case password รูปแบบต่างๆ
    it('hashPassword', async() => {
        const hashed = await hashPassword(password);
        expect(typeof hashed).toBe('string');
        expect(hashed).not.toBe(password);
        expect(hashed.length).toBeGreaterThan(20);
    })

    // password ถูกต้อง
    it("verifyPassword: Correct", async () => {
        const hash =  await hashPassword(password);
        const result = await verifyPassword(password, hash);
        expect(result).toBe(true);
    });

    // password มีปัญหา
    it("verifyPassword: Wrong", async () => {
        const hash =  await hashPassword(password);
        const result = await verifyPassword("123456789/*-++", hash);
        expect(result).toBe(false);
    });
})