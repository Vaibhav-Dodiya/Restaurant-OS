import { useModifierGroupModifiers } from "../hooks/useMenuLookup";
import type { ModifierGroupLookup } from "../types/menuLookup.types";

type ModifierGroupPickerProps = {
  group: ModifierGroupLookup;
  selectedIds: string[];
  onToggle: (modifierId: string, priceAdjustment: number, name: string) => void;
};

export const ModifierGroupPicker = ({ group, selectedIds, onToggle }: ModifierGroupPickerProps) => {
  const { data: modifiers, isLoading } = useModifierGroupModifiers(group.id);

  if (isLoading) {
    return <p className="text-xs text-text-secondary">Loading {group.name}...</p>;
  }

  if (!modifiers || modifiers.length === 0) {
    return null;
  }

  return (
    <div className="rounded-control border border-border p-3">
      <p className="text-xs font-medium text-text">
        {group.name}
        {group.isRequired && <span className="text-red-500"> *</span>}
        <span className="ml-1 text-text-secondary">
          (choose {group.minSelect}-{group.maxSelect})
        </span>
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {modifiers
          .filter((modifier) => modifier.isAvailable)
          .map((modifier) => {
            const isSelected = selectedIds.includes(modifier.id);
            const priceAdjustment = Number(modifier.priceAdjustment);

            return (
              <button
                key={modifier.id}
                type="button"
                onClick={() => onToggle(modifier.id, priceAdjustment, modifier.name)}
                className={`rounded-control border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-surface text-text-secondary hover:text-text"
                }`}
              >
                {modifier.name}
                {priceAdjustment !== 0 && (
                  <span className="ml-1">
                    {priceAdjustment > 0 ? "+" : ""}
                    {priceAdjustment}
                  </span>
                )}
              </button>
            );
          })}
      </div>
    </div>
  );
};
