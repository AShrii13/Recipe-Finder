import axios from "axios";
import { sampleRecipes } from "../data/recipes";

// Uses DummyJSON when online; falls back to bundled demo data when offline.
const API = "https://dummyjson.com/recipes";
export async function getRecipes() {
  try {
    const { data } = await axios.get(API, { params: { limit: 50 } , timeout: 5000 });
    if (Array.isArray(data.recipes) && data.recipes.length) return data.recipes;
  } catch (error) {
    console.info("Using local sample recipes:", error.message);
  }
  return sampleRecipes;
}
export async function getRecipe(id) {
  try {
    const { data } = await axios.get(`${API}/${id}`, { timeout: 5000 });
    if (data?.id) return data;
  } catch (error) {
    console.info("Using local recipe detail:", error.message);
  }
  return sampleRecipes.find(recipe => String(recipe.id) === String(id)) || null;
}