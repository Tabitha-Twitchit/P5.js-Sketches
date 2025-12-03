//initialize an empty array to pass numbers into, and 
//a total of numbers to pass in.
let randomCounts =[];
//notably this is the number of columns to be made, because draw
//runs continuosly the columns keep randomly growing. 
let total = 20;

function setup() {
  createCanvas(640, 240);
  //20 times, set successive values of an array to 0?
  for (let i = 0; i < total; i++) {
    randomCounts[i] = 0;
  }
}
//draw is called successively, once per frame? So I think
//things in this func by default will be repitious, akin to 
//monobehavior "Update" func
function draw() {
  background(255);
  //create a random int between 0 and the length of the array (20 here)
  let index = floor(random(randomCounts.length));
  //increment, the value at the index place by one? Confusing
  randomCounts[index]++;
  // sets drawing values
  stroke(0);
  fill(127);

  // initializes w. width must refer to the value assigned in 
  //the create canvas call? dividing it by the length of the array
  //so it's evenly carved up. 
  let w = width / randomCounts.length;
  
  //loops the length of the array (20)
  for (let j = 0; j < randomCounts.length; j++) {
    //creates a square, first 2 or 3 arg places it, 4th sets the 
    //height using the value at the current loop index.
    rect(j * w, height - randomCounts[j], w - 1, randomCounts[j]);
  }
}
