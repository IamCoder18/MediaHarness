import { spawnSync, SpawnSyncReturns } from 'child_process';
import { ToolRegistryEntry } from '../core/schema.js';

export abstract class BaseTool {
    protected entry: ToolRegistryEntry;

    constructor(entry: ToolRegistryEntry) {
        this.entry = entry;
        if (!this.entry.isAvailable) {
            throw new Error(`Tool ${this.entry.name} is not available.`);
        }
    }

    public abstract getVersion(): string;

    public runCommand(args: string[]): SpawnSyncReturns<string> {
        return spawnSync(this.entry.path, args, { encoding: 'utf-8' });
    }
}