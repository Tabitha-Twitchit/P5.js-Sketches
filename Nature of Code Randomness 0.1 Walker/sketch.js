//The esercise now requests programming a random walker that has a greater tendency to move down
//and to the right.
//Right would be a +X value I think. Down would be a -Y.
//AH, no, 0,0 in p5js (and other web?) is top left, so all values are pos


class Walker{
  constructor(){
    this.x = width / 2;
    this.y = height / 2;
  }
  show(){
    stroke(0);
    point(this.x, this.y);  
  }
  step(){
    //the down and to the right vars, top left is 0,0
    // let xStep = floor(random(4)) -1;
    // let yStep = floor(random(4)) -1;


    //The original more random vars
    let xStep = floor(random(3)) -1;
    let yStep = floor(random(3)) -1;
    this.x += xStep;
    this.y += yStep;
    // let choice = floor(random(4));
    // switch(choice){
    //   case 0:
    //     this.x++;
    //     break
    //     case 1:
    //       this.x--;
    //       break
    //       case 2:
    //         this.y++
    //         break
    //         case 3:
    //           this.y--
    //         }
          }
  
  }
        
function setup() {
  createCanvas(640, 240);
  walker = new Walker();
  background(255);
}

function draw(){
  walker.step();
  walker.show();
}

