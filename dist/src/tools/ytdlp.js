import { BaseTool } from './base.js';
export class Ytdlp extends BaseTool {
    constructor(entry) {
        super(entry);
    }
    getVersion() {
        const result = this.runCommand(['--version']);
        if (result.status === 0 && result.stdout) {
            return result.stdout.split('\n')[0];
        }
        return 'unknown';
    }
    download(url, options = {}) {
        const args = [url];
        if (options.format) {
            args.push('-f', options.format);
        }
        if (options.output) {
            args.push('-o', options.output);
        }
        if (options.extractAudio) {
            args.push('-x');
        }
        if (options.audioFormat) {
            args.push('--audio-format', options.audioFormat);
        }
        const result = this.runCommand(args);
        return result.status === 0;
    }
}
