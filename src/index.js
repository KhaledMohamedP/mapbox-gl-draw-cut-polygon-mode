import { default as cutPolygonMode } from "./mode.js";
import { default as drawStyles } from "./customDrawStyles.js";

import passing_draw_polygon from "./passing_draw_polygon.js";
import { modeName, passingModeName } from "./constants";

export { cutPolygonMode as splitPolygonMode };
export { drawStyles };

export default function CutPolygonMode(modes) {
  return {
    ...modes,
    [passingModeName]: passing_draw_polygon,
    [modeName]: cutPolygonMode,
  };
}
