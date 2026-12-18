import React from "react";
import { Link } from "react-router-dom";
export default function RecipeCard({recipe}) {
 const image = recipe.image || recipe.imageUrl || "https://placehold.co/600x400?text=Recipe";
 const time = (recipe.prepTimeMinutes || 0) + (recipe.cookTimeMinutes || 0);
 return <article className="card">
  <Link to={`/recipe/${recipe.id}`} className="imageLink"><img src={image} alt={recipe.name} loading="lazy" onError={e=>{e.currentTarget.src="https://placehold.co/600x400?text=Recipe"}}/></Link>
  <div className="cardBody"><div className="meta"><span>{recipe.cuisine || "Everyday"}</span><span>★ {Number(recipe.rating || 4.5).toFixed(1)}</span></div>
  <h3><Link to={`/recipe/${recipe.id}`}>{recipe.name}</Link></h3>
  <p className="muted">{recipe.difficulty || "Easy"} · {time || 20} min · {recipe.servings || 2} servings</p>
  <Link className="smallLink" to={`/recipe/${recipe.id}`}>View recipe →</Link></div>
 </article>;
}