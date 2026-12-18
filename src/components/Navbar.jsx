import React from "react";
import { Link } from "react-router-dom";
export default function Navbar() {
 return <header className="nav"><Link className="brand" to="/">🍲 RecipeFinder</Link><nav><Link to="/">Home</Link><a href="#about">About</a></nav></header>;
}