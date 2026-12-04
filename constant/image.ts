import recipe from "@/assets/myTabs/recipe.png";
import recipeOutline from "@/assets/myTabs/recipeOutline.png";
export const icons = {
  recipe,
  recipeOutline,
} as const;

export type IconKey = keyof typeof icons;
