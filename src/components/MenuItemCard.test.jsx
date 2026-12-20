import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MenuItemCard from "./MenuItemCard.jsx";

describe("MenuItemCard", () => {
  const mockItem = {
    id: "item-1",
    name: "Creamy Chicken Pasta",
    description: "Creamy pasta with chicken",
    category: "Western",
    price: 15,
    available: true,
  };

  it("should display menu item details", () => {
    render(<MenuItemCard item={mockItem} onAdd={vi.fn()} />);

    expect(screen.getByText("Creamy Chicken Pasta")).toBeInTheDocument();

    expect(screen.getByText("RM 15.00")).toBeInTheDocument();
  });

  it("should call onAdd when Add to cart is clicked", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();

    render(<MenuItemCard item={mockItem} onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    expect(onAdd).toHaveBeenCalledWith(mockItem);
  });

  it("should disable button when item is unavailable", () => {
    const unavailableItem = {
      ...mockItem,
      available: false,
    };

    render(<MenuItemCard item={unavailableItem} onAdd={vi.fn()} />);

    expect(screen.getByRole("button", { name: /sold out/i })).toBeDisabled();
  });
});
