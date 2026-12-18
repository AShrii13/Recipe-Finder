import React from "react";
import {Routes,Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RecipeDetail from "./pages/RecipeDetail";
import NotFound from "./pages/NotFound";
export default function App(){return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/recipe/:id" element={<RecipeDetail/>}/><Route path="*" element={<NotFound/>}/></Routes><footer>© 2026 RecipeFinder · Academic demo project</footer></>}