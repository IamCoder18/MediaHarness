import { BaseTool } from './base.js';
import { ToolRegistryEntry } from '../core/schema.js';

export interface YtdlpOptions {
    format?: string;
    output?: string;
    extractAudio?: boolean;
    audioFormat?: string; // e.g. 'mp3'
}

export class Ytdlp extends BaseTool {
    constructor(entry: ToolRegistryEntry) {
        super(entry);
    }

    public getVersion(): string {
        const result = this.runCommand(['--version']);
        if (result.status === 0 && result.stdout) {
             return result.stdout.split('\n')[0];
        }
        return 'unknown';
    }

    public download(url: string, options: YtdlpOptions = {}): boolean {
        const args: string[] = [url];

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