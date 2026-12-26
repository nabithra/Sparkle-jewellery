"use client";

import { useShop } from "./ShopProvider";

export function AddToBagButton({
  id,
  className,
  children = "Add to cart",
}: {
  id: string;
  className?: string;
  children?: string;
}) {
  const { addToBag } = useShop();
  return (
    <button className={className} type="button" onClick={() => addToBag(id)}>
      {children}
    </button>
  );
}
