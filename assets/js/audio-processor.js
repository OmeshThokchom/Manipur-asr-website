export class AudioProcessor {
    constructor() {
        this.isRecording = false;
        this.setupElements();
        this.setupEventListeners();
    }

    setupElements() {
        this.dropzone = document.getElementById('dropzone');
        this.fileInput = document.getElementById('fileInput');
        this.recordBtn = document.getElementById('recordBtn');
        this.recordStatus = document.getElementById('recordStatus');
        this.transcript = document.getElementById('transcript');
        this.confidence = document.getElementById('confidence');
        this.copyBtn = document.getElementById('copyBtn');
    }

    setupEventListeners() {
        // File upload handling
        this.dropzone.addEventListener('click', () => this.fileInput.click());
        this.dropzone.addEventListener('dragover', this.handleDragOver.bind(this));
        this.dropzone.addEventListener('dragleave', this.handleDragLeave.bind(this));
        this.dropzone.addEventListener('drop', this.handleDrop.bind(this));
        
        // Recording
        this.recordBtn.addEventListener('click', this.toggleRecording.bind(this));
        
        // Copy functionality
        this.copyBtn.addEventListener('click', () => this.copyTranscript());
        
        // Copy code blocks
        document.querySelectorAll('.copy-code').forEach(button => {
            button.addEventListener('click', () => this.copyCodeBlock(button));
        });
    }

    handleDragOver(e) {
        e.preventDefault();
        this.dropzone.classList.add('dragover');
    }

    handleDragLeave() {
        this.dropzone.classList.remove('dragover');
    }

    handleDrop(e) {
        e.preventDefault();
        this.dropzone.classList.remove('dragover');
        
        // Simulate processing
        this.updateTranscript("ꯑꯗꯣꯝꯒꯤ ꯑꯣꯗꯤꯑꯣ ꯐꯥꯏꯜ ꯑꯗꯣꯝꯒꯤ ꯊꯤꯔꯛꯄꯥ ꯃꯇꯃꯗꯥ ꯑꯦꯅꯦꯂꯥꯏꯖꯒꯤꯕꯨ ꯍꯦꯟꯅꯥ ꯎꯕꯗꯥ ꯂꯩ...");
        this.confidence.textContent = "Processing...";
        
        setTimeout(() => {
            this.updateTranscript("ꯍꯦꯜꯂꯣꯏ, ꯑꯩꯍꯥꯛꯅꯥ ꯃꯅꯤꯄꯨꯔꯤꯒꯤ ꯑꯦꯁ.ꯑꯥꯔ꯭ꯁ ꯇꯦꯛꯅꯣꯂꯣꯖꯤꯗꯥ ꯑꯀꯨꯞꯄꯥ ꯑꯣꯏꯕꯥ ꯎꯅꯒꯗꯕꯒꯤꯗꯃꯛꯇꯥ ꯇꯔꯥꯝꯅꯥ ꯐꯣꯡꯈꯤ꯫");
            this.confidence.textContent = "92%";
        }, 2000);
    }

    toggleRecording() {
        this.isRecording = !this.isRecording;
        
        if (this.isRecording) {
            this.startRecording();
        } else {
            this.stopRecording();
        }
    }

    startRecording() {
        this.recordBtn.classList.add('recording');
        this.recordStatus.textContent = "Recording... Speak now";
        this.updateTranscript("ꯑꯦꯁ.ꯑꯥꯔ꯭ꯁ ꯁꯤꯁꯇꯦꯝꯅꯥ ꯅꯍꯥꯛꯀꯤ ꯋꯥꯍꯩꯄꯔꯦꯡꯁꯤꯡ ꯇꯔꯥꯝꯅꯥ ꯇꯥꯕꯗꯥ ꯂꯩ...");
        this.confidence.textContent = "Listening...";
    }

    stopRecording() {
        this.recordBtn.classList.remove('recording');
        this.recordStatus.textContent = "Click to start recording";
        
        setTimeout(() => {
            this.updateTranscript("ꯍꯦꯜꯂꯣꯏ, ꯑꯩꯍꯥꯛꯅꯥ ꯃꯅꯤꯄꯨꯔꯤꯒꯤ ꯑꯦꯁ.ꯑꯥꯔ꯭ꯁ ꯇꯦꯛꯅꯣꯂꯣꯖꯤꯗꯥ ꯑꯀꯨꯞꯄꯥ ꯑꯣꯏꯕꯥ ꯎꯅꯒꯗꯕꯒꯤꯗꯃꯛꯇꯥ ꯇꯔꯥꯝꯅꯥ ꯐꯣꯡꯈꯤ꯫");
            this.confidence.textContent = "89%";
        }, 1000);
    }

    updateTranscript(text) {
        this.transcript.textContent = text;
    }

    copyTranscript() {
        this.copyToClipboard(this.transcript.textContent, this.copyBtn);
    }

    copyCodeBlock(button) {
        const codeBlock = button.previousElementSibling.querySelector('code');
        this.copyToClipboard(codeBlock.textContent, button);
    }

    copyToClipboard(text, button) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        
        const originalText = button.textContent;
        button.textContent = "Copied!";
        setTimeout(() => {
            button.textContent = originalText;
        }, 2000);
    }
}
