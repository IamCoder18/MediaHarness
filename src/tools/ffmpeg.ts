import { BaseTool } from './base.js';
import { ToolRegistryEntry } from '../core/schema.js';

export interface FfmpegOptions {
    vcodec?: string;
    acodec?: string;
    scale?: string; // e.g., '1280:-1'
}

export class Ffmpeg extends BaseTool {
    constructor(entry: ToolRegistryEntry) {
        super(entry);
    }

    public getVersion(): string {
        const result = this.runCommand(['-version']);
        if (result.status === 0 && result.stdout) {
             return result.stdout.split('\n')[0];
        }
        return 'unknown';
    }

    public transcode(input: string, output: string, options: FfmpegOptions = {}): boolean {
        const args: string[] = ['-y', '-i', input];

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