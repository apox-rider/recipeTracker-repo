 

recipe={
    ratings:[2,5,4,6,7,33,45]
    
}




function getAverageRating(recipe){
  const ratings=recipe.ratings;
  const total=ratings.reduce((sum,rating)=>sum+rating,0);
  const average=total/ratings.length;
  return average;
}
console.log(getAverageRating(recipe));