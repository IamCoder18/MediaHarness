import { BaseTool } from './base.js';
export class Ffmpeg extends BaseTool {
    constructor(entry) {
        super(entry);
    }
    getVersion() {
        const result = this.runCommand(['-version']);
        if (result.status === 0 && result.stdout) {
            return result.stdout.split('\n')[0];
        }
        return 'unknown';
    }
    transcode(input, output, options = {}) {
        const args = ['-y', '-i', input];
        if (options.vcodec) {
            args.push('-vcodec', options.vcodec);
        }
        if (options.acodec) {
            args.push('-acodec', options.acodec);
        }
        if (options.scale) {
            args.push('-vf', `scale=${options.scale}`);
        }
        args.push(output);
        const result = this.runCommand(args);
        return result.status === 0;
    }
}
