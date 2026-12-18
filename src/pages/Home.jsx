import React, { useEffect, useMemo, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import { getRecipes } from "../api/recipes";
const categories = ["All","Breakfast","Lunch","Dinner","Dessert","Vegetarian"];
export default function Home() {
 const [recipes,setRecipes] = useState([]), [query,setQuery] = useState(""), [category,setCategory] = useState("All"), [loading,setLoading] = useState(true), [error,setError] = useState("");
 useEffect(()=>{ let active=true; getRecipes().then(data=>{if(active)setRecipes(data)}).catch(()=>setError("Could not load recipes.")).finally(()=>{if(active)setLoading(false)}); return ()=>{active=false}; },[]);
 const visible = useMemo(()=>recipes.filter(r=>{
  const text = `${r.name} ${r.cuisine || ""} ${(r.tags || []).join(" ")} ${(r.mealType || []).join(" ")}`.toLowerCase();
  const matchesText = text.includes(query.toLowerCase().trim());
  const tags = [...(r.tags||[]),...(r.mealType||[])].map(x=>x.toLowerCase());
  const matchesCategory = category==="All" || tags.includes(category.toLowerCase()) || (category==="Vegetarian" && tags.includes("vegetarian"));
  return matchesText && matchesCategory;
 }),[recipes,query,category]);
 return <main><section className="hero"><p className="eyebrow">DISCOVER · COOK · ENJOY</p><h1>Find your next<br/><em>favourite recipe.</em></h1><p>Simple ideas, delicious meals and step-by-step inspiration.</p>
  <div className="search"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search pizza, pasta, salad..." aria-label="Search recipes"/><button onClick={()=>document.getElementById("catalogue").scrollIntoView({behavior:"smooth"})}>Search</button></div>
 </section>
 <section id="catalogue" className="catalogue"><div className="sectionHead"><div><p className="eyebrow">THE COLLECTION</p><h2>Explore recipes</h2></div><span className="muted">{visible.length} recipes</span></div>
 <div className="filters">{categories.map(c=><button key={c} className={category===c?"filter active":"filter"} onClick={()=>setCategory(c)}>{c}</button>)}</div>
 {loading ? <p className="notice">Loading delicious ideas…</p> : error ? <p className="notice">{error}</p> : visible.length ? <div className="grid">{visible.map(r=><RecipeCard key={r.id} recipe={r}/>)}</div> : <p className="notice">No recipes found. Try another search or category.</p>}
 </section><section id="about" className="about"><h2>Good food starts with an idea.</h2><p>RecipeFinder is a student demonstration project built with React, Vite and the DummyJSON Recipes API, with local sample data for offline practice.</p></section>
 </main>;
}