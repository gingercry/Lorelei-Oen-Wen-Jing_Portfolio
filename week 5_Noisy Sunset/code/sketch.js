/* DN3008 Generative Art
 * Week 5 - Randomness & Noise
 * Assignment
 * Lorelei Oen
 */

/* the pattern of noise reminded me of dust particles in the air when sunlight shines on them, creating abstract, drifting patterns. I experimented with layering shapes filled with the noise pattern, to create visually interesting gradients. By focusing the pattern in the middle, I could create a sun as the focal point. By using hemispheres, I could also create the optical effect of the sun along the horizon and reflecting along the surface of the ocean. With the 3 waves, an abstract scene is created. I selected a sunset scene as I think the noise visually represents the dispersal of sunlight quite well, as the particles are concentrated in the middle and become more dispersed as it goes further, as well as the light bloom effect in photography.
*/
function setup() {
  createCanvas(512, 512); // Creates a 512x512 pixel drawing canvas
  frameRate(20);          
  noFill();               
}

// draw() loops continuously (20 times a second), creating a shimmering/static-noise effect
function draw() {
  // Sets a deep dark-blue background (R: 0, G: 0, B: 102) and clears the previous frame
  background(0, 0, 102);

  // 1. BACKGROUND SKY
  
  stroke(200); // Sets point color to light gray
  var standardDeviation = 150; // Controls how tightly clustered the points are around y = 0

  // Draws 5,000 points across the top area of the canvas
  for (var i = 0; i < 5000; i++) {
    // randomGaussian() clusters numbers near the mean (0) and tapers off further away.
    // This makes the gray speckles densest near the top edge (y=0) and sparser lower down.
    var backDist = randomGaussian(0, standardDeviation);
    
    // Creates a 2D vector with a random horizontal X position and the Gaussian vertical Y position
    var b = createVector(random(-width, width), backDist);
    point(b.x, b.y); // Draws a single pixel at (b.x, b.y)
  }


  // 2. SUNSET (Concentric Rings)
 
  push(); // Saves the current coordinate system state before moving the origin
  
  // Moves the (0,0) origin horizontally to the center, and vertically just above the middle
  translate(width / 2, 3 * height / 7);

  //Outer Red Halo
  stroke(215, 8, 30); // Deep crimson red
  for (var i = 0; i < 25000; i++) {
    // Note: max(random(0, 0), random(0, 1)) evaluates to random(0, 1) since random(0,0) is always 0.
    // Multiplies that random value by 1/3 of the canvas width to set the outer radius limit.
    var cirDist = (max(random(0, 0), random(0, 1)) * width) / 3; 
    
    // Picks a random angle around the circle in radians (PI * 2 is a full circle; PI * 3 overlaps 1.5x)
    var angle = random(0, PI * 3);
    
    // Converts the polar angle into a unit direction vector (X and Y values between -1 and 1)
    var c = createVector(cos(angle), sin(angle));
    c.mult(cirDist); // Scales the unit vector outward by the random radius distance
    point(c.x, c.y); // Plots the point relative to the translated sun center
  }

  //Middle Orange Layer
  stroke(215, 78, 30); // Warm reddish-orange
  for (var i = 0; i < 15000; i++) {
    // Same circular distribution logic, but with a smaller radius (width / 4)
    var cirDist = (max(random(0, 0), random(0, 1)) * width) / 4;
    var angle = random(0, PI * 3);
    var c = createVector(cos(angle), sin(angle));
    c.mult(cirDist);
    point(c.x, c.y);
  }

  //Inner Yellow-Orange Core
  stroke(175, 108, 30, 80); // Golden-amber color with low opacity (alpha = 80 out of 255) for soft blending
  for (var i = 0; i < 15000; i++) {
    // Tightest radius (width / 7) to form the bright core of the sun
    var cirDist = (max(random(0, 0), random(0, 1)) * width) / 7;
    var angle = random(0, PI * 3);
    var c = createVector(cos(angle), sin(angle)); // Unit vector coordinates between -1 and 1
    c.mult(cirDist); // Scales vector length to the chosen distance
    point(c.x, c.y); 
  }
  pop(); 

  // 3. OCEAN WAVES 
  push(); // Isolates the coordinates
  
  //Wave 1 (Top Wave)
  stroke(25, 100, 200); // Medium ocean blue
  translate(0, 3 * height / 5); // Moves origin down to 60% of the canvas height
  var amp = 20; // Amplitude: sets the wave's peak height to 20 pixels up and down

  for (var i = 0; i < 5000; i++) {
    var waveX = random(0, width); // Picks a random horizontal position across the canvas
    
    // Uses cosine to calculate the wave's vertical curve.
    // Multiplying by (PI * 6) creates 3 complete wave cycles across the canvas width.
    var waveY = cos((waveX / width) * PI * 6) * amp;
    
    // Adds random vertical scatter (-15 to +15 px) to give the wave a misty/stippled texture
    waveY += random(-15, 15);
    point(waveX, waveY);
  }
  
  //Wave 2 (Middle Wave)
  stroke(25, 100, 200);
  // Note: translate() is cumulative inside the same push()/pop() block,
  // so this shifts the origin down an additional 1/8th of the canvas height.
  translate(0, height / 8);
  var amp = 20;
  for (var i = 0; i < 5000; i++) {
    var waveX = random(0, width);
    var waveY = cos((waveX / width) * PI * 6) * amp;
    waveY += random(-15, 15);
    point(waveX, waveY);
  }

  //Wave 3 (Bottom Wave)
  stroke(25, 100, 200);
  // Shifts the origin down another 1/8th of the canvas height from Wave 2
  translate(0, height / 8);
  var amp = 20;
  for (var i = 0; i < 5000; i++) {
    var waveX = random(0, width);
    var waveY = cos((waveX / width) * PI * 6) * amp;
    waveY += random(-15, 15);
    point(waveX, waveY);
  }
  pop(); 
}
