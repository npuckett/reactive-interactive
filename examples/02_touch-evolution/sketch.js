// ==============================================
// TOUCH: EVOLUTION OVER TIME
// ==============================================
// This example demonstrates how systems can evolve and change
// their behavior based on interaction history.
// 
// CONCEPTS COVERED:
// - REACTIVE: Always resets to default (no evolution)
// - INTERACTIVE: Evolves through distinct life stages
// - Evolution: Behavior fundamentally changes over time
// - Memory: Long-term tracking affects future behavior
// - Resistance/Inertia: Harder to affect at different stages
// - Personality: Each life stage has unique characteristics
// ==============================================

// ==============================================
// GLOBAL VARIABLES
// ==============================================
let reactiveCircle;      // Simple reactive object
let interactiveCircle;   // Complex interactive object

// ==============================================
// REACTIVE CIRCLE CLASS
// ==============================================
// Simple object that always behaves the same way
// No memory, no evolution, no personality
// ==============================================
class ReactiveCircle {
  constructor(x, y, radius) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.size = radius * 2;
    this.targetSize = this.size;  // Size it wants to be
    this.isPressed = false;
  }
  
  // Check if touch is inside circle
  contains(tx, ty) {
    let d = dist(tx, ty, this.x, this.y);
    return d < this.radius;
  }
  
  // React to touch - always the same response
  onTouch() {
    this.isPressed = true;
    this.targetSize = this.radius * 3;  // Always grows to 3x
  }
  
  // Stop reacting
  onRelease() {
    this.isPressed = false;
    this.targetSize = this.radius * 2;  // Always returns to 2x (original)
  }
  
  // Update state
  update() {
    // Smoothly interpolate to target size
    this.size = lerp(this.size, this.targetSize, 0.15);
  }
  
  // Draw the circle
  display() {
    colorMode(HSB, 360, 100, 100);
    
    // Color is always the same: gray or yellow
    if (this.isPressed) {
      fill(50, 100, 100);  // Yellow when pressed
    } else {
      fill(0, 0, 30);  // Dark gray when not pressed
    }
    
    noStroke();
    circle(this.x, this.y, this.size);
  }
}

// ==============================================
// INTERACTIVE CIRCLE CLASS
// ==============================================
// Complex object that evolves through life stages
// Has memory, personality, and changes behavior over time
// ==============================================
class InteractiveCircle {
  constructor(x, y, radius) {
    this.x = x;
    this.y = y;
    this.baseRadius = radius;
    this.currentRadius = radius;
    this.targetRadius = radius;
    
    // MEMORY: Track interaction history
    this.totalTouches = 0;           // Total touches over lifetime
    this.touchesThisStage = 0;       // Touches in current life stage
    this.lastTouchTime = 0;          // When last touched
    this.birthTime = millis();       // When circle was created
    
    // EVOLUTION: Life stages
    this.stage = 'infant';           // Current life stage
    this.stageProgress = 0;          // Progress through current stage (0-100)
    this.touchesNeeded = 10;         // Touches needed to evolve
    
    // PERSONALITY: Changes with stage
    this.resistance = 0.5;           // How much it resists touch (0=no resistance, 1=full resistance)
    this.growthRate = 1.0;           // How much it grows per touch
    this.decayRate = 0.1;            // How fast it shrinks when ignored
    this.excitability = 1.0;         // How responsive to touch
    
    // ALIVENESS: Continuous animation
    this.pulsePhase = 0;
    this.pulseSpeed = 0.05;
    
    // VISUAL: Color and effects
    this.hue = 180;
    this.particles = [];
  }
  
  // Check if touch is inside circle
  contains(tx, ty) {
    let d = dist(tx, ty, this.x, this.y);
    return d < this.currentRadius;
  }
  
  // Respond to touch - behavior changes based on stage
  onTouch() {
    this.totalTouches++;
    this.touchesThisStage++;
    this.lastTouchTime = millis();
    
    // RESISTANCE: Touch impact is reduced by resistance
    // Higher resistance = less response
    let touchImpact = (1 - this.resistance) * this.excitability;
    
    // Grow based on current personality
    let growth = this.baseRadius * this.growthRate * touchImpact;
    this.targetRadius += growth;
    
    // Constrain based on stage
    let maxSize = this.getMaxSize();
    this.targetRadius = constrain(this.targetRadius, this.baseRadius, maxSize);
    
    // Update stage progress
    this.stageProgress = (this.touchesThisStage / this.touchesNeeded) * 100;
    
    // Check if ready to evolve to next stage
    if (this.touchesThisStage >= this.touchesNeeded) {
      this.evolve();
    }
    
    // Create particles - fewer when resistant, more when excitable
    let particleCount = floor(5 * touchImpact);
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: this.x,
        y: this.y,
        vx: random(-2, 2),
        vy: random(-2, 2),
        size: random(3, 10),
        life: 40,
        alpha: 100
      });
    }
  }
  
  // EVOLUTION: Progress to next life stage
  evolve() {
    this.touchesThisStage = 0;
    this.stageProgress = 0;
    
    // Change stage and update personality
    if (this.stage === 'infant') {
      this.stage = 'child';
      this.touchesNeeded = 15;
      this.resistance = 0.2;        // Low resistance, very responsive
      this.growthRate = 1.5;        // Grows a lot
      this.decayRate = 0.15;        // Shrinks quickly when ignored
      this.excitability = 1.5;      // Very excitable
      this.hue = 150;               // Green
      
    } else if (this.stage === 'child') {
      this.stage = 'adult';
      this.touchesNeeded = 25;
      this.resistance = 0.5;        // Moderate resistance
      this.growthRate = 0.8;        // Grows less
      this.decayRate = 0.08;        // Shrinks slowly
      this.excitability = 0.8;      // Less excitable
      this.hue = 220;               // Blue
      
    } else if (this.stage === 'adult') {
      this.stage = 'elder';
      this.touchesNeeded = 999999;  // Cannot evolve further
      this.resistance = 0.8;        // High resistance
      this.growthRate = 0.3;        // Barely grows
      this.decayRate = 0.05;        // Very stable
      this.excitability = 0.4;      // Not very excitable
      this.hue = 280;               // Purple
    }
  }
  
  // Get maximum size based on stage
  getMaxSize() {
    if (this.stage === 'infant') return this.baseRadius * 3;
    if (this.stage === 'child') return this.baseRadius * 4;
    if (this.stage === 'adult') return this.baseRadius * 5;
    if (this.stage === 'elder') return this.baseRadius * 4;
    return this.baseRadius * 3;
  }
  
  // Update state every frame
  update() {
    // PERSONALITY: Shrink over time when not touched (decay)
    let timeSinceTouch = millis() - this.lastTouchTime;
    if (timeSinceTouch > 500) {
      this.targetRadius -= this.decayRate;
      this.targetRadius = max(this.targetRadius, this.baseRadius);
    }
    
    // RESISTANCE: Smooth movement with inertia
    // Higher resistance = slower response (more inertia)
    let responseSpeed = 0.1 * (1 - this.resistance * 0.5);
    this.currentRadius = lerp(this.currentRadius, this.targetRadius, responseSpeed);
    
    // ALIVENESS: Pulse animation
    this.pulsePhase += this.pulseSpeed;
    
    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      let p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 1;
      p.alpha = map(p.life, 0, 40, 0, 100);
      
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }
  
  // Draw the circle
  display() {
    colorMode(HSB, 360, 100, 100);
    
    // Calculate visual properties based on stage
    let pulseAmount = sin(this.pulsePhase) * 8;
    let displayRadius = this.currentRadius + pulseAmount;
    
    let saturation = map(this.excitability, 0, 2, 50, 100);
    let brightness = 70;
    
    // Draw main circle
    fill(this.hue, saturation, brightness);
    noStroke();
    circle(this.x, this.y, displayRadius * 2);
    
    // Draw evolution progress ring
    push();
    noFill();
    stroke(this.hue, 100, 90);
    strokeWeight(5);
    strokeCap(ROUND);
    let progressAngle = map(this.stageProgress, 0, 100, 0, TWO_PI);
    arc(this.x, this.y, displayRadius * 2.3, displayRadius * 2.3, -HALF_PI, -HALF_PI + progressAngle);
    pop();
    
    // Draw particles
    for (let p of this.particles) {
      fill(this.hue, 80, 100, p.alpha);
      noStroke();
      circle(p.x, p.y, p.size);
    }
    
    // Draw stage indicator
    fill(0, 0, 100);
    noStroke();
    textSize(12);
    textAlign(CENTER, CENTER);
    text(this.totalTouches, this.x, this.y);
  }
  
  // Get stage info for display
  getStageInfo() {
    return {
      name: this.stage.toUpperCase(),
      touches: this.totalTouches,
      progress: floor(this.stageProgress),
      resistance: floor(this.resistance * 100),
      excitability: floor(this.excitability * 100)
    };
  }
}

// ==============================================
// SETUP FUNCTION - Runs once when page loads
// ==============================================
function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // Lock mobile gestures to prevent browser interference
  lockGestures();
  
  // Create reactive circle (top)
  reactiveCircle = new ReactiveCircle(width / 2, height / 4, 60);
  
  // Create interactive circle (bottom)
  interactiveCircle = new InteractiveCircle(width / 2, height * 0.7, 60);
  
  // Set text properties
  textAlign(CENTER, CENTER);
}

// ==============================================
// DRAW FUNCTION - Runs continuously
// ==============================================
function draw() {
  background(20);
  
  // Draw dividing line
  stroke(80);
  strokeWeight(2);
  line(0, height / 2, width, height / 2);
  
  // Update and display both circles
  reactiveCircle.update();
  reactiveCircle.display();
  
  interactiveCircle.update();
  interactiveCircle.display();
  
  // Draw labels and info
  drawLabels();
}

// ==============================================
// TOUCH HANDLING
// ==============================================
function touchStarted() {
  // Check reactive circle
  if (reactiveCircle.contains(mouseX, mouseY)) {
    reactiveCircle.onTouch();
  }
  
  // Check interactive circle
  if (interactiveCircle.contains(mouseX, mouseY)) {
    interactiveCircle.onTouch();
  }
  
  return false;  // Prevent default
}

function touchEnded() {
  reactiveCircle.onRelease();
  return false;  // Prevent default
}

// ==============================================
// DRAW LABELS
// ==============================================
function drawLabels() {
  colorMode(HSB, 360, 100, 100);
  
  // Reactive label
  fill(0, 0, 80);
  noStroke();
  textSize(18);
  text("REACTIVE", width / 2, 40);
  textSize(14);
  text("Touch to expand", width / 2, 65);
  text("(Always resets to default)", width / 2, 85);
  
  // Interactive label and info
  fill(0, 0, 80);
  textSize(18);
  text("INTERACTIVE", width / 2, height / 2 + 40);
  textSize(14);
  text("Touch to grow and evolve", width / 2, height / 2 + 65);
  
  // Show stage information
  let info = interactiveCircle.getStageInfo();
  textSize(12);
  fill(0, 0, 70);
  
  text("Stage: " + info.name + " (" + info.touches + " total touches)", width / 2, height - 100);
  text("Evolution: " + info.progress + "%", width / 2, height - 80);
  text("Resistance: " + info.resistance + "% (harder to affect)", width / 2, height - 60);
  text("Excitability: " + info.excitability + "% (response intensity)", width / 2, height - 40);
  
  textSize(11);
  fill(0, 0, 60);
  text("Infant → Child → Adult → Elder", width / 2, height - 20);
}
