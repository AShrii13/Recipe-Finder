import React, {useEffect,useState} from "react";
import {Link,useParams} from "react-router-dom";
import {getRecipe} from "../api/recipes";
export default function RecipeDetail(){
 const {id}=useParams(),[recipe,setRecipe]=useState(null),[loading,setLoading]=useState(true);
 useEffect(()=>{let active=true;setLoading(true);getRecipe(id).then(r=>{if(active)setRecipe(r)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[id]);
 if(loading)return <main className="detailWrap"><p className="notice">Loading recipe…</p></main>;
 if(!recipe)return <main className="detailWrap"><h2>Recipe not found</h2><Link to="/">Back to recipes</Link></main>;
 const ingredients=recipe.ingredients||[], instructions=recipe.instructions||[];
 return <main className="detailWrap"><Link className="back" to="/">← Back to recipes</Link><div className="detail">
  <img className="detailImage" src={recipe.image||recipe.imageUrl||"https://placehold.co/900x700?text=Recipe"} alt={recipe.name}/>
  <div className="detailContent"><p className="eyebrow">{recipe.cuisine||"RECIPE"} · {recipe.difficulty||"EASY"}</p><h1>{recipe.name}</h1><p className="muted">★ {recipe.rating||"4.5"} &nbsp; · &nbsp; {(recipe.prepTimeMinutes||0)+(recipe.cookTimeMinutes||0)} minutes &nbsp; · &nbsp; {recipe.servings||2} servings</p>
  <h2>Ingredients</h2><ul className="ingredients">{ingredients.map((item,i)=><li key={i}>{item}</li>)}</ul>
  <h2>Instructions</h2><ol className="steps">{instructions.map((item,i)=><li key={i}>{item}</li>)}</ol>
  </div></div></main>;
}