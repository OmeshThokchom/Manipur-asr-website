import { initParticles } from './particles.config.js';
import { AudioProcessor } from './audio-processor.js';

document.addEventListener('DOMContentLoaded', function() {
    // Initialize particles
    initParticles();
    
    // Initialize audio processing
    new AudioProcessor();
});
