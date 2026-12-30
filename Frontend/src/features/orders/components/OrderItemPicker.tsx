import { Plus, Search } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

import { useAvailableMenuItems, useMenuItemModifierGroups, useMenuItemVariants } from "../hooks/useMenuLookup";
import type { DraftOrderItem } from "../types/order.types";
import { ModifierGroupPicker } from "./ModifierGroupPicker";

type SelectedModifier = { id: string; name: string; priceAdjustment: number };

export const OrderItemPicker = ({ onAdd }: { onAdd: (item: DraftOrderItem) => void }) => {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 300);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [selectedModifiers, setSelectedModifiers] = useState<SelectedModifier[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  const { data: items, isLoading: itemsLoading } = useAvailableMenuItems(debouncedSearch);
  const { data: variants, isLoading: variantsLoading } = useMenuItemVariants(selectedItemId);
  const { data: modifierGroups } = useMenuItemModifierGroups(selectedItemId);

  const selectedItem = items?.find((item) => item.id === selectedItemId) ?? null;
  const selectedVariant = variants?.find((variant) => variant.id === selectedVariantId) ?? null;

  const resetSelection = () => {
    setSelectedItemId(null);
    setSelectedVariantId(null);
    setSelectedModifiers([]);
    setQuantity(1);
    setNotes("");
  };

  const toggleModifier = (modifierId: string, priceAdjustment: number, name: string) => {
    setSelectedModifiers((current) => {
      const exists = current.some((modifier) => modifier.id === modifierId);

      if (exists) {
        return current.filter((modifier) => modifier.id !== modifierId);
      }

      return [...current, { id: modifierId, name, priceAdjustment }];
    });
  };

  const handleAdd = () => {
    if (!selectedItem || !selectedVariant) return;

    const modifierTotal = selectedModifiers.reduce((sum, modifier) => sum + modifier.priceAdjustment, 0);

    onAdd({
      key: crypto.randomUUID(),
      variantId: selectedVariant.id,
      variantName: selectedVariant.name,
      menuItemName: selectedItem.name,
      unitPrice: Number(selectedVariant.price),
      quantity,
      modifierIds: selectedModifiers.map((modifier) => modifier.id),
      modifierLabel: selectedModifiers.map((modifier) => modifier.name).join(", "),
      modifierTotal,
      notes: notes || undefined,
    });

    resetSelection();
  };

  return (
    <div className="flex flex-col gap-3 rounded-card border border-border bg-background p-4">
      <div className="relative">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search menu items..."
          className="w-full rounded-control border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text placeholder:text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
      </div>

      {!selectedItemId && (
        <div className="max-h-48 overflow-y-auto rounded-control border border-border">
          {itemsLoading && <p className="p-3 text-sm text-text-secondary">Loading menu items...</p>}
          {!itemsLoading && (items?.length ?? 0) === 0 && (
            <p className="p-3 text-sm text-text-secondary">No available items found.</p>
          )}
          {items?.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItemId(item.id)}
              className="flex w-full items-center justify-between border-b border-border px-3 py-2 text-left text-sm last:border-0 hover:bg-soft-green"
            >
              <span className="text-text">{item.name}</span>
              <span className="text-xs text-text-secondary">{item.category.name}</span>
            </button>
          ))}
        </div>
      )}

      {selectedItem && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-text">{selectedItem.name}</p>
            <button
              type="button"
              onClick={resetSelection}
              className="text-xs font-medium text-primary hover:text-primary-hover"
            >
              Change item
            </button>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-medium text-text-secondary">Variant</p>
            {variantsLoading && <p className="text-xs text-text-secondary">Loading variants...</p>}
            <div className="flex flex-wrap gap-2">
              {variants?.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`rounded-control border px-2.5 py-1 text-xs font-medium transition-colors ${
                    selectedVariantId === variant.id
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-surface text-text-secondary hover:text-text"
                  }`}
                >
                  {variant.name} &middot; ₹{variant.price}
                </button>
              ))}
            </div>
          </div>

          {modifierGroups?.map((group) => (
            <ModifierGroupPicker
              key={group.id}
              group={group}
              selectedIds={selectedModifiers.map((modifier) => modifier.id)}
              onToggle={toggleModifier}
            />
          ))}

          <div className="flex items-end gap-3">
            <div>
              <p className="mb-1.5 text-xs font-medium text-text-secondary">Qty</p>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                className="w-20 rounded-control border border-border bg-surface px-2 py-1.5 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <div className="flex-1">
              <Textarea
                label="Notes (optional)"
                rows={1}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="e.g. no onions"
              />
            </div>
            <Button
              type="button"
              disabled={!selectedVariantId}
              onClick={handleAdd}
              className="w-auto px-4"
            >
              <Plus size={16} />
              Add
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
