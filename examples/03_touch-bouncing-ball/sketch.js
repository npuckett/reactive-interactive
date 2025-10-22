// ==============================================
// BOUNCING BALL WITH INERTIA
// ==============================================
// A ball that bounces around the screen with physics.
// Touch the screen to energize it, increasing its speed.
// The ball "wants" to maintain a natural resting speed.
// 
// CONCEPTS COVERED:
// - p5play Sprite for physics-based movement
// - Direction and speed properties
// - Memory: Tracks total touches and energy level
// - Personality: Has natural speed it wants to maintain
// - Evolution: Becomes more resistant as it gets faster
// - Aliveness: Continuous movement and visual pulse
// - Inertia: Speed gradually returns to target
// ==============================================

// ==============================================
// BOUNCING BALL CLASS
// ==============================================
// Interactive ball with physics, memory, and personality
// ==============================================
class BouncingBall {
  constructor(x, y, diameter) {
    // Create sprite using p5play
    this.sprite = new Sprite(x, y, diameter);
    this.sprite.diameter = diameter;
    this.sprite.bounciness = 1.0;      // Perfect elastic collisions
    this.sprite.friction = 0;          // No friction loss
    this.sprite.rotationLock = true;   // Don't rotate when bouncing
    
    // PERSONALITY: Speed characteristics
    this.baseSpeed = 3;                // Natural resting speed
    this.currentSpeed = this.baseSpeed; // Current actual speed
    this.targetSpeed = this.baseSpeed; // Speed it wants to be
    this.maxSpeed = 15;                // Maximum possible speed
    this.speedInertia = 0.015;         // How fast speed returns to target (lower = more inertia)
    this.speedBoost = 2.5;             // Speed increase per touch
    
    // MEMORY: Track interaction history
    this.totalTouches = 0;             // Total touches over lifetime
    this.energy = 0;                   // Current energy level (0-100)
    this.maxEnergy = 100;              // Maximum energy
    this.energyGain = 15;              // Energy gained per touch
    this.energyDecay = 0.2;            // Energy lost per frame
    
    // EVOLUTION: Resistance increases with speed
    this.resistance = 0;               // Current resistance (0-1)
    this.baseResistance = 0.2;         // Minimum resistance
    
    // ALIVENESS: Visual effects
    this.pulsePhase = 0;
    this.pulseSpeed = 0.1;
    this.hue = 180;                    // Cyan
    this.particles = [];
    this.trailParticles = [];          // Trail behind ball
    
    // Set initial random direction
    let randomAngle = random(TWO_PI);
    this.sprite.direction = degrees(randomAngle);
    this.sprite.speed = this.baseSpeed;
  }
  
  // Touch anywhere on screen to energize the ball
  onTouch() {
    this.totalTouches++;
    
    // MEMORY: Increase energy
    this.energy += this.energyGain;
    this.energy = constrain(this.energy, 0, this.maxEnergy);
    
    // PERSONALITY: Increase speed, but affected by resistance
    // Higher resistance = less speed gained
    let effectiveBoost = this.speedBoost * (1 - this.resistance);
    this.targetSpeed += effectiveBoost;
    this.targetSpeed = constrain(this.targetSpeed, this.baseSpeed, this.maxSpeed);
    
    // Create particle burst at ball's current position
    let particleCount = floor(map(this.resistance, 0, 1, 10, 3));
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: this.sprite.x,
        y: this.sprite.y,
        vx: random(-4, 4),
        vy: random(-4, 4),
        size: random(5, 15),
        life: 50,
        alpha: 100
      });
    }
  }
  
  // Update state every frame
  update() {
    // PERSONALITY: Speed gradually returns to base speed (inertia)
    if (this.targetSpeed > this.baseSpeed) {
      this.targetSpeed -= this.speedInertia;
      if (this.targetSpeed < this.baseSpeed) {
        this.targetSpeed = this.baseSpeed;
      }
    }
    
    // Apply current speed to sprite (smooth interpolation)
    this.currentSpeed = lerp(this.currentSpeed, this.targetSpeed, 0.05);
    this.sprite.speed = this.currentSpeed;
    
    // MEMORY: Energy decays over time
    if (this.energy > 0) {
      this.energy -= this.energyDecay;
    }
    
    // EVOLUTION: Resistance increases based on speed
    // Faster = harder to speed up further
    this.resistance = map(this.currentSpeed, this.baseSpeed, this.maxSpeed, 
                         this.baseResistance, 0.9);
    this.resistance = constrain(this.resistance, this.baseResistance, 0.9);
    
    // ALIVENESS: Pulse animation
    this.pulsePhase += this.pulseSpeed;
    
    // Color shifts based on speed
    // Cyan (slow) -> Green -> Yellow -> Red (fast)
    this.hue = map(this.currentSpeed, this.baseSpeed, this.maxSpeed, 180, 0);
    
    // Update diameter based on pulse and speed
    let pulseAmount = sin(this.pulsePhase) * 5;
    let speedScale = map(this.currentSpeed, this.baseSpeed, this.maxSpeed, 1, 1.3);
    this.sprite.diameter = this.sprite.diameter * 0.95 + 
                          (60 * speedScale + pulseAmount) * 0.05;
    
    // Create trail particles based on speed
    if (frameCount % 3 === 0 && this.currentSpeed > this.baseSpeed * 1.5) {
      this.trailParticles.push({
        x: this.sprite.x,
        y: this.sprite.y,
        size: this.sprite.diameter * 0.6,
        life: 20,
        alpha: 60
      });
    }
    
    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      let p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 1;
      p.alpha = map(p.life, 0, 50, 0, 100);
      
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
    
    // Update trail particles
    for (let i = this.trailParticles.length - 1; i >= 0; i--) {
      let p = this.trailParticles[i];
      p.life -= 1;
      p.alpha = map(p.life, 0, 20, 0, 60);
      p.size *= 0.95;
      
      if (p.life <= 0) {
        this.trailParticles.splice(i, 1);
      }
    }
    
    // Bounce off walls (p5play handles this, but we can enhance it)
    this.handleWallBounce();
  }
  
  // Handle wall bouncing
  handleWallBounce() {
    let margin = this.sprite.diameter / 2;
    
    // Left and right walls
    if (this.sprite.x - margin < 0) {
      this.sprite.x = margin;
      this.sprite.velocity.x = abs(this.sprite.velocity.x);
      this.createBounceEffect();
    } else if (this.sprite.x + margin > width) {
      this.sprite.x = width - margin;
      this.sprite.velocity.x = -abs(this.sprite.velocity.x);
      this.createBounceEffect();
    }
    
    // Top and bottom walls
    if (this.sprite.y - margin < 0) {
      this.sprite.y = margin;
      this.sprite.velocity.y = abs(this.sprite.velocity.y);
      this.createBounceEffect();
    } else if (this.sprite.y + margin > height) {
      this.sprite.y = height - margin;
      this.sprite.velocity.y = -abs(this.sprite.velocity.y);
      this.createBounceEffect();
    }
  }
  
  // Create visual effect when bouncing off wall
  createBounceEffect() {
    // Small particle burst on bounce
    for (let i = 0; i < 3; i++) {
      this.particles.push({
        x: this.sprite.x,
        y: this.sprite.y,
        vx: random(-2, 2),
        vy: random(-2, 2),
        size: random(3, 8),
        life: 30,
        alpha: 80
      });
    }
  }
  
  // Draw the ball and effects (p5play draws sprite automatically)
  display() {
    colorMode(HSB, 360, 100, 100);
    
    // Draw trail particles first (behind ball)
    for (let p of this.trailParticles) {
      fill(this.hue, 60, 80, p.alpha);
      noStroke();
      circle(p.x, p.y, p.size);
    }
    
    // Draw burst particles
    for (let p of this.particles) {
      fill(this.hue, 80, 100, p.alpha);
      noStroke();
      circle(p.x, p.y, p.size);
    }
    
    // Set sprite color
    let saturation = map(this.energy, 0, this.maxEnergy, 60, 100);
    let brightness = map(this.energy, 0, this.maxEnergy, 60, 95);
    this.sprite.color = color(this.hue, saturation, brightness);
    this.sprite.stroke = color(this.hue, 100, 100);
    this.sprite.strokeWeight = 3;
    
    // Draw energy ring around ball
    push();
    noFill();
    stroke(this.hue, 100, 100);
    strokeWeight(4);
    strokeCap(ROUND);
    let energyAngle = map(this.energy, 0, this.maxEnergy, 0, TWO_PI);
    arc(this.sprite.x, this.sprite.y, this.sprite.diameter * 1.5, 
        this.sprite.diameter * 1.5, -HALF_PI, -HALF_PI + energyAngle);
    pop();
    
    // Draw direction indicator (arrow)
    push();
    translate(this.sprite.x, this.sprite.y);
    rotate(radians(this.sprite.direction));
    fill(0, 0, 100);
    noStroke();
    triangle(15, 0, -8, -5, -8, 5);
    pop();
  }
  
  // Get info for display
  getInfo() {
    return {
      touches: this.totalTouches,
      speed: this.currentSpeed.toFixed(1),
      targetSpeed: this.targetSpeed.toFixed(1),
      baseSpeed: this.baseSpeed.toFixed(1),
      resistance: floor(this.resistance * 100),
      energy: floor(this.energy),
      direction: floor(this.sprite.direction)
    };
  }
}

// ==============================================
// GLOBAL VARIABLES
// ==============================================
let ball;

// ==============================================
// SETUP FUNCTION - Runs once when page loads
// ==============================================
function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // Lock mobile gestures to prevent browser interference
  lockGestures();
  
  // Create the bouncing ball
  ball = new BouncingBall(width / 2, height / 2, 60);
  
  // Set text properties
  textAlign(CENTER, CENTER);
}

// ==============================================
// DRAW FUNCTION - Runs continuously
// ==============================================
function draw() {
  background(20);
  
  // Update and display the ball
  ball.update();
  ball.display();
  
  // Draw info
  drawInfo();
}

// ==============================================
// TOUCH HANDLING
// ==============================================
function touchStarted() {
  // Touch anywhere to energize the ball
  ball.onTouch();
  
  return false;  // Prevent default
}

function touchEnded() {
  return false;  // Prevent default
}

// ==============================================
// DRAW INFO
// ==============================================
function drawInfo() {
  colorMode(HSB, 360, 100, 100);
  
  // Title
  fill(0, 0, 90);
  noStroke();
  textSize(24);
  text("BOUNCING BALL", width / 2, 40);
  
  // Instructions
  textSize(16);
  fill(0, 0, 80);
  text("Touch screen to energize", width / 2, 70);
  
  // Get ball info
  let info = ball.getInfo();
  
  // Display stats
  textSize(14);
  fill(0, 0, 70);
  
  let y = height - 140;
  text("Touches: " + info.touches, width / 2, y);
  y += 25;
  text("Speed: " + info.speed + " (wants " + info.baseSpeed + ")", width / 2, y);
  y += 25;
  text("Target: " + info.targetSpeed + " (slowly returning)", width / 2, y);
  y += 25;
  text("Resistance: " + info.resistance + "% (increases with speed)", width / 2, y);
  y += 25;
  text("Energy: " + info.energy + "%", width / 2, y);
  
  // Principles
  textSize(12);
  fill(0, 0, 60);
  text("Memory • Personality • Evolution • Aliveness", width / 2, height - 20);
}
