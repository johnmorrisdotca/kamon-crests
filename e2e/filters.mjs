// The shared filter panel inside `root`, by the names of its parts.
export const filters = (root) => {
  const part = (name) => root.getByTestId("filters").locator(`[part="${name}"]`);
  return {
    toggle: part("opener"),
    count: part("count"),
    clear: part("clear"),
    chips: part("chips"),
    panel: part("panel"),
    row: (group) => root.getByTestId("filters").locator(`[part="row"][data-group="${group}"]`),
  };
};
