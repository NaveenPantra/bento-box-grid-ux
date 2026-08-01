import { GridState } from "@bento-box/types/gridState.types";
import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";

export type ParseGridStateResult = {
  isValid: boolean;
  gridState: GridState | null;
  error: string | null;
};

export const parseAndValidateGridState = (
  gridConfigText: string,
): ParseGridStateResult => {
  if (!gridConfigText || !gridConfigText.trim()) {
    return {
      isValid: false,
      gridState: null,
      error: "Grid config JSON cannot be empty",
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(gridConfigText);
  } catch (err) {
    return {
      isValid: false,
      gridState: null,
      error: err instanceof Error ? err.message : "Invalid JSON syntax",
    };
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return {
      isValid: false,
      gridState: null,
      error: "Root JSON must be an object",
    };
  }

  const obj = parsed as Record<string, unknown>;
  if (!("grid" in obj) || typeof obj.grid !== "object" || obj.grid === null) {
    return {
      isValid: false,
      gridState: null,
      error: "JSON must contain a 'grid' object",
    };
  }

  const grid = obj.grid as Record<string, unknown>;

  if (
    !("gridConfig" in grid) ||
    typeof grid.gridConfig !== "object" ||
    grid.gridConfig === null
  ) {
    return {
      isValid: false,
      gridState: null,
      error: "JSON must contain 'grid.gridConfig' object",
    };
  }

  if (!("gridItems" in grid) || !Array.isArray(grid.gridItems)) {
    return {
      isValid: false,
      gridState: null,
      error: "JSON must contain 'grid.gridItems' array",
    };
  }

  const gridConfig = grid.gridConfig as Record<string, unknown>;
  const requiredConfigFields: (keyof GridConfig)[] = [
    "rows",
    "cols",
    "rowGap",
    "colGap",
    "cellHeight",
    "cellWidth",
  ];

  for (const field of requiredConfigFields) {
    if (!(field in gridConfig) || typeof gridConfig[field] !== "number") {
      return {
        isValid: false,
        gridState: null,
        error: `Property 'grid.gridConfig.${field}' is required and must be a number`,
      };
    }
  }

  return {
    isValid: true,
    gridState: parsed as GridState,
    error: null,
  };
};
