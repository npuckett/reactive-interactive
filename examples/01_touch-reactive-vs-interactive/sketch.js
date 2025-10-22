// ==============================================
// TOUCH: REACTIVE VS INTERACTIVE
// ==============================================
// This example demonstrates the fundamental difference between
// reactive and interactive elements.
// 
// CONCEPTS COVERED:
// - REACTIVE: Simple trigger/response (circle changes color when touched)
// - INTERACTIVE: Internal state, memory, personality, and aliveness
// - Memory: System remembers past interactions
// - Personality: Designed intention in how it responds
// - Evolution: Behavior changes over time based on history
// - Aliveness: Continuous animation showing the element is "alive"
// ==============================================

// ==============================================
// REACTIVE CIRCLE (TOP)
// ==============================================
let reactiveColor = 100;  // Dark gray by default
let reactiveX, reactiveY, reactiveRadius;

// ==============================================
// INTERACTIVE CIRCLE (BOTTOM)
// ==============================================
let interactiveX, interactiveY, interactiveRadius;
let interactiveEnergy = 0;           // Current energy level (0-100)
let interactiveMaxEnergy = 100;      // Maximum energy capacity
let interactiveMood = 0.5;           // Mood affects how it responds (0=resistant, 1=eager)
let interactiveTouchCount = 0;       // Memory: tracks total touches
let interactiveLastTouchTime = 0;    // Memory: when last touched
let interactiveHue = 200;            // Color shifts based on state
let interactiveParticles = [];       // Visual feedback particles

// PULSE RATE SYSTEM - The circle "wants" to maintain a natural heartbeat
let interactivePulseRate = 0.03;     // Current pulse rate (speed of breathing)
let targetPulseRate = 0.03;          // Natural resting pulse rate (slow, calm)
let maxPulseRate = 0.15;             // Maximum excited pulse rate (fast)
let pulseInertia = 0.02;             // How quickly pulse returns to target (lower = more inertia)
let pulseBump = 0.05;                // How much each touch increases pulse rate
let interactivePulsePhase = 0;       // Phase of the pulse animation

// ==============================================
// SETUP FUNCTION - Runs once when page loads
// ==============================================
function setup() 
{
  createCanvas(windowWidth, windowHeight);
  
  // Lock mobile gestures to prevent browser interference
  lockGestures();
  
  // Set color mode for interactive circle
  colorMode(HSB, 360, 100, 100);
  
  // Position reactive circle (top half)
  reactiveX = width / 2;
  reactiveY = height / 4;
  reactiveRadius = 80;
  
  // Position interactive circle (bottom half)
  interactiveX = width / 2;
  interactiveY = height * 0.7;
  interactiveRadius = 80;
  
  // Set text properties
  textAlign(CENTER, CENTER);
  textSize(16);
}

// ==============================================
// DRAW FUNCTION - Runs continuously
// ==============================================
function draw() 
{
  background(20);  // Dark background
  
  // Draw dividing line
  stroke(80);
  strokeWeight(2);
  line(0, height / 2, width, height / 2);
  
  drawReactiveCircle();
  drawInteractiveCircle();
  drawLabels();
  
  // Update interactive circle's internal state every frame
  updateInteractiveState();
}

// ==============================================
// REACTIVE CIRCLE - Simple trigger/response
// ==============================================
function drawReactiveCircle() 
{
  // Simple: When touched, it's bright yellow. When not touched, it's dark gray.
  // No memory, no personality, no internal state.
  
  colorMode(HSB, 360, 100, 100);
  
  // Map color value to dramatic change: dark gray to bright yellow
  if (reactiveColor > 200) {
    // Touched state: bright yellow
    fill(50, 100, 100);
  } else {
    // Normal state: dark gray
    fill(0, 0, 30);
  }
  
  noStroke();
  circle(reactiveX, reactiveY, reactiveRadius * 2);
  
  // Fade back to dark when not being touched
  if (reactiveColor > 100) {
    reactiveColor -= 8;
  }
}

// ==============================================
// INTERACTIVE CIRCLE - Complex internal state
// ==============================================
function drawInteractiveCircle() 
{
  // ALIVENESS: Continuous breathing animation driven by pulse rate
  interactivePulsePhase += interactivePulseRate;
  
  // Pulse amplitude increases with energy (bigger breaths when energized)
  let pulseAmplitude = map(interactiveEnergy, 0, interactiveMaxEnergy, 8, 25);
  let breathe = sin(interactivePulsePhase) * pulseAmplitude;
  let currentRadius = interactiveRadius + breathe;
  
  // Color shifts based on energy and mood - MORE DRAMATIC
  // Deep blue (calm) -> Cyan -> Green (energized) -> Yellow (excited) -> Red (overwhelmed)
  interactiveHue = map(interactiveEnergy, 0, interactiveMaxEnergy, 220, 0);
  let saturation = map(interactiveMood, 0, 1, 40, 100);
  let brightness = map(interactiveEnergy, 0, interactiveMaxEnergy, 35, 95);
  
  // Draw main circle
  fill(interactiveHue, saturation, brightness);
  noStroke();
  circle(interactiveX, interactiveY, currentRadius * 2);
  
  // Draw energy ring (shows current energy level)
  push();
  noFill();
  stroke(interactiveHue, 100, 100);
  strokeWeight(4);
  strokeCap(ROUND);
  let energyAngle = map(interactiveEnergy, 0, interactiveMaxEnergy, 0, TWO_PI);
  arc(interactiveX, interactiveY, currentRadius * 2.5, currentRadius * 2.5, -HALF_PI, -HALF_PI + energyAngle);
  pop();
  
  // Draw and update particles
  for (let i = interactiveParticles.length - 1; i >= 0; i--) {
    let p = interactiveParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 1;
    p.alpha = map(p.life, 0, 60, 0, 100);
    
    fill(interactiveHue, 80, 100, p.alpha);
    noStroke();
    circle(p.x, p.y, p.size);
    
    if (p.life <= 0) {
      interactiveParticles.splice(i, 1);
    }
  }
  
  // Display touch count (memory)
  fill(360, 0, 100);
  textSize(14);
  text(interactiveTouchCount + " touches", interactiveX, interactiveY);
}

// ==============================================
// UPDATE INTERACTIVE STATE - Internal logic
// ==============================================
function updateInteractiveState() 
{
  // PERSONALITY: Energy naturally decreases over time (it needs attention)
  if (interactiveEnergy > 0) {
    interactiveEnergy -= 0.15;
  }
  
  // ALIVENESS: Pulse rate returns to target with inertia
  // The circle "wants" to maintain its natural heartbeat
  if (interactivePulseRate > targetPulseRate) {
    // Slow down gradually (inertia brings it back to calm)
    interactivePulseRate -= pulseInertia;
    if (interactivePulseRate < targetPulseRate) {
      interactivePulseRate = targetPulseRate;
    }
  }
  
  // EVOLUTION: Mood changes based on how often we interact
  // If neglected (no touch for a while), becomes more resistant
  // If engaged frequently, becomes more eager
  let timeSinceTouch = millis() - interactiveLastTouchTime;
  
  if (timeSinceTouch > 3000) {
    // Neglected: becomes resistant (harder to energize)
    interactiveMood = lerp(interactiveMood, 0.2, 0.01);
  } else if (timeSinceTouch < 1000 && interactiveTouchCount > 5) {
    // Engaged: becomes eager (easier to energize)
    interactiveMood = lerp(interactiveMood, 0.9, 0.01);
  }
  
  // PERSONALITY: If overstimulated, becomes resistant
  if (interactiveEnergy > 80) {
    interactiveMood = lerp(interactiveMood, 0.3, 0.02);
  }
}

// ==============================================
// TOUCH HANDLING
// ==============================================
function touchStarted() 
{
  // Check if touching REACTIVE circle (top)
  let dReactive = dist(mouseX, mouseY, reactiveX, reactiveY);
  if (dReactive < reactiveRadius) {
    // REACTIVE: Simple on/off response
    reactiveColor = 255;  // Trigger bright state
  }
  
  // Check if touching INTERACTIVE circle (bottom)
  let dInteractive = dist(mouseX, mouseY, interactiveX, interactiveY);
  if (dInteractive < interactiveRadius) {
    // INTERACTIVE: Complex response based on internal state
    
    // MEMORY: Remember this touch
    interactiveTouchCount++;
    interactiveLastTouchTime = millis();
    
    // PERSONALITY: Response depends on mood
    // Eager mood = gains more energy, resistant mood = gains less energy
    let energyGain = 20 * interactiveMood;
    interactiveEnergy += energyGain;
    interactiveEnergy = constrain(interactiveEnergy, 0, interactiveMaxEnergy);
    
    // ALIVENESS: Increase pulse rate (touch makes heart beat faster)
    // More mood = bigger pulse increase
    let pulseBumpAmount = pulseBump * interactiveMood;
    interactivePulseRate += pulseBumpAmount;
    interactivePulseRate = constrain(interactivePulseRate, targetPulseRate, maxPulseRate);
    
    // Create particles for visual feedback (more particles when eager)
    let particleCount = floor(8 * interactiveMood);
    for (let i = 0; i < particleCount; i++) {
      interactiveParticles.push({
        x: interactiveX,
        y: interactiveY,
        vx: random(-3, 3),
        vy: random(-3, 3),
        size: random(5, 20),
        life: 60,
        alpha: 100
      });
    }
  }
  
  return false;  // Prevent default
}

function touchEnded() 
{
  return false;  // Prevent default
}

// ==============================================
// DRAW LABELS
// ==============================================
function drawLabels() 
{
  // Reset to white text
  colorMode(HSB, 360, 100, 100);
  
  // Reactive label
  fill(0, 0, 80);
  noStroke();
  textSize(18);
  text("REACTIVE", width / 2, 40);
  textSize(14);
  text("Touch to change color", width / 2, 65);
  text("(Simple trigger/response)", width / 2, 85);
  
  // Interactive label
  fill(0, 0, 80);
  textSize(18);
  text("INTERACTIVE", width / 2, height / 2 + 40);
  textSize(14);
  text("Touch to energize", width / 2, height / 2 + 65);
  
  // Show interactive state info
  textSize(12);
  fill(0, 0, 60);
  noStroke();
  let moodText = interactiveMood > 0.7 ? "Eager" : interactiveMood < 0.3 ? "Resistant" : "Neutral";
  text("Mood: " + moodText, width / 2, height - 80);
  text("Energy: " + floor(interactiveEnergy) + "%", width / 2, height - 60);
  
  // Show pulse rate
  let pulseRatePercent = floor(map(interactivePulseRate, targetPulseRate, maxPulseRate, 0, 100));
  text("Pulse: " + pulseRatePercent + "% (wants to return to resting)", width / 2, height - 40);
  
  text("(Memory + Personality + Evolution + Aliveness)", width / 2, height - 20);
}
