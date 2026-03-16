import { spawnSync } from 'child_process';
export class BaseTool {
    entry;
    constructor(entry) {
        this.entry = entry;
        if (!this.entry.isAvailable) {
            throw new Error(`Tool ${this.entry.name} is not available.`);
        }
    }
    runCommand(args) {
        return spawnSync(this.entry.path, args, { encoding: 'utf-8' });
    }
}
