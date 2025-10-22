# GitHub Copilot Instructions for reactive-interactive

## Repository Overview

This repository contains **p5-phone**, a library that simplifies mobile hardware access for p5.js projects, along with **p5play** integration. The primary purpose is to handle mobile sensors, microphone, touch interactions, and browser gestures with ease.

The goal for this repository is to create a series of simple examples that highlight the difference between very simple reactive components on screen vs interactive. 
The examples will highlight a series of principles
- Memory - having a component understand what has happened before
- Personality - designing a clear inention on how the system responds to the input. Does it resist or encourage
- Evolution - this uses the previous 2 principles to allow responses to change over time 
- Aliveness - the component should never be off. It should always have a 'heartbeat' to show it is interactive

These examples will eventually lead to the creation of interactive digital characters, but for these initial examples, please stick with simple graphic elements.

- All examples should be designed for phones. 
- - Use the template inside p5-phone as a starting point
- Draw with simple shapes using p5
- use methods inside p5 play to allow for more complex movement and response, such as Sprite

- Build out both objects as custom classes
- comment the code thoroughly

Each example should show a reactive element and an interactive element on the same canvas to explain the comparison.



## Project Structure

```
reactive-interactive/
├── p5-phone/                    # Main library package
│   ├── src/                     # Source code
│   │   └── p5-phone.js         # Main library file (~1165 lines)
│   ├── examples/                # Interactive examples and demos
│   │   ├── blankTemplate/      # Starter template
│   │   ├── homepage/           # Landing page
│   │   ├── Phone and Gif/      # Visual demonstrations
│   │   │   ├── collision/
│   │   │   ├── fetch/
│   │   │   ├── fly/
│   │   │   └── roll/
│   │   ├── Phone Sensor Examples/        # Full examples with documentation
│   │   │   ├── microphone/
│   │   │   ├── movement/
│   │   │   ├── sound/
│   │   │   ├── touch/
│   │   │   └── vibration/
│   │   ├── Phone Sensor Examples - Minimal/  # Stripped-down examples
│   │   └── UXcompare/          # UX comparison demos
│   ├── package.json            # npm package configuration
│   ├── p5-phone.yaml          # Package metadata
│   └── README.md              # Library documentation
└── p5play/                     # p5play physics library integration
    ├── p5play.js              # Full source
    ├── p5play.min.js          # Minified version
    ├── p5play.d.ts            # TypeScript definitions
    ├── planck.min.js          # Physics engine
    └── package.json
```

## Key Technologies

- **p5.js**: Creative coding framework
- **p5.sound**: Audio library for p5.js
- **p5play**: Physics and sprite library
- **Mobile Device APIs**: Accelerometer, Gyroscope, Microphone, Touch, Vibration
- **Browser APIs**: DeviceOrientation, DeviceMotion, MediaDevices

## Core Library Features (p5-phone)

### Mobile Sensor Access
- Device orientation (rotationX, rotationY, rotationZ)
- Accelerometer (accelerationX, accelerationY, accelerationZ)
- Gyroscope data
- Shake and movement detection
- Microphone input (requires p5.sound)
- Touch events and multi-touch
- Vibration/haptic feedback

### Gesture Management
- Locks/disables default mobile browser gestures (zoom, refresh, back)
- Prevents scrolling and pull-to-refresh
- Handles permission requests for sensors

### Debugging
- On-screen debug console for mobile testing
- Error display and logging
- Sensor status monitoring

### Key Functions
- `lockGestures()` - Disable default mobile gestures
- `enableGyroTap()` - Request motion sensor permissions with button/tap
- `enableAudio()` - Enable audio playback on mobile
- `showDebug()` - Display debug panel
- `debug(label, ...values)` - Log debug information

## Browser Compatibility

- iOS 13+ (Safari)
- Android 7+ (Chrome)
- Chrome 80+
- Safari 13+
- Firefox 75+

## Code Style Guidelines

### File Structure for Examples
Each example should follow this pattern:

```javascript
// ==============================================
// [EXAMPLE TITLE]
// ==============================================
// Brief description of what this example demonstrates
// 
// CONCEPTS COVERED:
// - List of concepts
// - One per line
// ==============================================

// Global variables with descriptive comments
let variableName = defaultValue;

// ==============================================
// SETUP FUNCTION - Runs once when page loads
// ==============================================
function setup() {
    createCanvas(windowWidth, windowHeight);
    lockGestures();
    // Additional setup...
}

// ==============================================
// DRAW FUNCTION - Runs continuously
// ==============================================
function draw() {
    background(240);
    // Drawing code...
}
```

### Best Practices

1. **Always use comments** - Examples are educational, explain what each section does
2. **Check sensor availability** - Use `window.sensorsEnabled` before reading sensor values
3. **Request permissions explicitly** - Use `enableGyroTap()` for motion sensors
4. **Handle mobile gestures** - Call `lockGestures()` in setup to prevent unwanted browser behaviors
5. **Use descriptive variable names** - Prioritize clarity over brevity
6. **Include visual feedback** - Change background color or display text when sensors are active
7. **Add instructions** - Tell users what to do (e.g., "Tilt your device")
8. **Constrain sensor values** - Use `constrain()` to limit ranges when appropriate
9. **Format numbers** - Use `.toFixed(1)` for readable decimal display
10. **Angle mode** - Specify `angleMode(DEGREES)` or `angleMode(RADIANS)` explicitly

### Example HTML Structure

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Example Title</title>
    <script src="https://cdn.jsdelivr.net/npm/p5@latest/lib/p5.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/p5@latest/lib/addons/p5.sound.min.js"></script>
    <script src="https://unpkg.com/p5-phone@latest/src/p5-phone.js"></script>
    <style>
        body { margin: 0; padding: 0; overflow: hidden; }
    </style>
</head>
<body>
    <script src="sketch.js"></script>
</body>
</html>
```

## Common Patterns

### Motion Sensor Permissions
```javascript
function setup() {
    createCanvas(windowWidth, windowHeight);
    lockGestures();
    enableGyroTap('ENABLE MOTION SENSORS', 'Requesting motion sensors...');
}

function draw() {
    if (window.sensorsEnabled) {
        // Read sensor values
        let tiltX = rotationX;
        let tiltY = rotationY;
    } else {
        // Show instructions to enable
    }
}
```

### Audio Input
```javascript
let mic;

function setup() {
    createCanvas(windowWidth, windowHeight);
    lockGestures();
    mic = new p5.AudioIn();
    enableAudio(mic);  // Request microphone permissions
}

function draw() {
    if (window.audioEnabled && mic) {
        let level = mic.getLevel();
        // Use microphone level
    }
}
```

### Touch Handling
```javascript
function touchStarted() {
    // Handle touch start
    return false;  // Prevent default
}

function touchEnded() {
    // Handle touch end
    return false;  // Prevent default
}
```

## When Creating New Examples

1. **Choose the appropriate folder**:
   - `Phone Sensor Examples/` for fully documented examples
   - `Phone Sensor Examples - Minimal/` for bare-bones implementations
   - `UXcompare/` for interaction comparisons

2. **Include both files**: `index.html` and `sketch.js`

3. **Add comprehensive comments** in the sketch.js file

4. **Test on actual mobile devices** - Emulators don't support all sensors

5. **Handle permission failures gracefully** - Display helpful error messages

## Testing Guidelines

- Test on both iOS and Android devices
- Verify sensor permissions are requested properly
- Check that gestures are locked (no unwanted zoom/scroll)
- Ensure audio playback works after user interaction
- Verify debug panel displays errors correctly

## Common Issues and Solutions

1. **Sensors not working**: Ensure `enableGyroTap()` is called and user has tapped the button
2. **Audio not playing**: Call `enableAudio()` and ensure it's after user interaction
3. **Page still scrolling**: Make sure `lockGestures()` is called in setup()
4. **Undefined sensor values**: Check `window.sensorsEnabled` before reading sensor data

## Documentation Style

When adding documentation:
- Use clear, concise language
- Include code examples inline
- Link to p5.js reference documentation where applicable
- Explain why, not just what
- Consider mobile-first context

## Version Control

- Main library: `p5-phone/src/p5-phone.js`
- Version defined in: `p5-phone/package.json`
- Examples should use `@latest` CDN links for convenience

## When Suggesting Code

- **Prioritize mobile compatibility** - Always consider touch, sensors, and mobile browsers
- **Use p5-phone functions** - Don't reinvent permission handling or gesture locking
- **Follow the established comment style** - Match the verbose, educational approach
- **Test assumptions** - Check if sensors are enabled before using them
- **Provide complete examples** - Include both HTML and JS files
- **Consider performance** - Mobile devices have limited resources
