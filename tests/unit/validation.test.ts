import { describe, expect, it } from "vitest";
import { itemSchema } from "@/lib/validation";
describe("itemSchema", () => { it("accepts a trimmed name", () => { expect(itemSchema.parse({ name: "  demo  " }).name).toBe("demo"); }); it("rejects an empty name", () => { expect(itemSchema.safeParse({ name: "" }).success).toBe(false); }); });
