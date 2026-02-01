import React, { useState } from 'react';
import { cowData } from '../data/data';
import '../index.css';

export default function SpeciesPage() {
 const [searchTerm, setSearchTerm] = useState('');

 const filteredCows = searchTerm 
  ? cowData.filter(cow =>
    cow.name.toLowerCase().includes(searchTerm.toLowerCase())
   )
  : [];

 return (
  <div className="species-page">
   <h2>Species</h2>
   <div className="search-bar">
    <input
     type="text"
     placeholder="Search for a cow..."
     value={searchTerm}
     onChange={e => setSearchTerm(e.target.value)}
    />
   </div>

   <div className="cow-list">
    {filteredCows.length > 0 && (
     filteredCows.map((cow, index) => (
      <div key={index} className="cow-card">
       <h3>{cow.name}</h3>
       <div className="cow-details">
        <p><strong>FEMALE AGE:</strong> {cow.femaleAge}</p>
        <p><strong>MILK YIELD:</strong> {cow.milkYield}</p>
        <p><strong>WEIGHT:</strong> {cow.weight}</p>
        <p><strong>COLOURS:</strong> {cow.colors}</p>
        <p><strong>ORIGIN:</strong> {cow.origin}</p>
        <p><strong>SPL FEATURES:</strong> {cow.splFeatures}</p>
       </div>
       <div className="cow-images">
        {cow.images.map((image, i) => (
         <div key={i} className="image-container">
          <img src={image} alt={`${cow.name} ${i + 1}`} />
         </div>
        ))}
       </div>
      </div>
     ))
    )}
   </div>
  </div>
 );
}