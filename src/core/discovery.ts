import { spawnSync } from 'child_process';
import { ToolRegistry, ToolRegistryEntry } from './schema.js';
import * as fs from 'fs';
import * as path from 'path';

export const REQUIRED_TOOLS = [
    'ffmpeg',
    'magick',
    'gs',
    'pdftotext', // proxy for poppler
    'soffice', // proxy for libreoffice
    'exiftool',
    'mediainfo',
    'sox',
    'yt-dlp',
    'optipng',
    'inkscape'
];

export function discoverTool(name: string): ToolRegistryEntry {
    const isWindows = process.platform === 'win32';
    // Use `where` on Windows, `which` on Unix
    const command = isWindows ? 'where' : 'which';

    let isAvailable = false;
    let executablePath = '';
    let version = '';

    try {
        const whichResult = spawnSync(command, [name], { encoding: 'utf-8' });
        if (whichResult.status === 0 && whichResult.stdout) {
            executablePath = whichResult.stdout.trim().split('\n')[0]; // take first result
            isAvailable = true;

            // Try to get version
            const versionResult = spawnSync(executablePath, ['--version'], { encoding: 'utf-8' });
            if (versionResult.status === 0 && versionResult.stdout) {
                // Heuristic: take the first line of --version output
                version = versionResult.stdout.trim().split('\n')[0];
            } else if (versionResult.stderr) {
                 // Some tools print version to stderr
                 version = versionResult.stderr.trim().split('\n')[0];
            }
        }
    } catch (e) {
        // Error executing which/where
        isAvailable = false;
    }

    return {
        name,
        path: executablePath,
        version: version || 'unknown',
        lastUpdated: new Date(),
        isAvailable
    };
}

export function buildRegistry(): ToolRegistry {
    const tools: Record<string, ToolRegistryEntry> = {};
    for (const tool of REQUIRED_TOOLS) {
        tools[tool] = discoverTool(tool);
    }
    return { tools };
}

export function saveRegistry(registry: ToolRegistry, filepath: string = 'registry.json') {
    fs.writeFileSync(filepath, JSON.stringify(registry, null, 2));
}

export function loadRegistry(filepath: string = 'registry.json'): ToolRegistry | null {
    if (fs.existsSync(filepath)) {
        try {
            const data = fs.readFileSync(filepath, 'utf-8');
            return JSON.parse(data);
        } catch (e) {
            return null;
        }
    }
    return null;
}
