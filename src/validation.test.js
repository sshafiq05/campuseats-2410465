import { describe, it, expect } from "vitest";
import { validate } from "./components/CheckoutForm.jsx";

describe("Checkout Validation", () => {
  it("should pass with valid checkout details", () => {
    const values = {
      name: "Shafiq",
      mahallah: "Ali",
      pickupTime: "12:00",
    };

    expect(validate(values)).toEqual({});
  });

  it("should reject name with less than 3 characters", () => {
    const values = {
      name: "SA",
      mahallah: "Ali",
      pickupTime: "12:00",
    };

    expect(validate(values)).toHaveProperty("name");
  });

  it("should reject empty mahallah", () => {
    const values = {
      name: "Shafiq",
      mahallah: "",
      pickupTime: "12:00",
    };

    expect(validate(values)).toHaveProperty("mahallah");
  });

  it("should reject pickup time before 07:00", () => {
    const values = {
      name: "Shafiq",
      mahallah: "Ali",
      pickupTime: "06:00",
    };

    expect(validate(values)).toHaveProperty("pickupTime");
  });

  it("should reject pickup time after 22:00", () => {
    const values = {
      name: "Shafiq",
      mahallah: "Ali",
      pickupTime: "23:00",
    };

    expect(validate(values)).toHaveProperty("pickupTime");
  });

  it("should reject empty pickup time", () => {
    const values = {
      name: "Shafiq",
      mahallah: "Ali",
      pickupTime: "",
    };

    expect(validate(values)).toHaveProperty("pickupTime");
  });
});
