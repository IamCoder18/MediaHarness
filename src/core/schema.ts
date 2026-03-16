export interface ToolRegistryEntry {
    name: string;
    path: string;
    version: string;
    lastUpdated: Date;
    isAvailable: boolean;
}

export interface ToolRegistry {
    tools: Record<string, ToolRegistryEntry>;
}

export interface TaskManifest {
    id: string;
    tool: string;
    inputs: string[];
    outputs: string[];
    parameters: Record<string, any>;
    status: 'pending' | 'running' | 'completed' | 'failed';
}

export interface ConfigurationProfile {
    name: string;
    description: string;
    defaultTools: Record<string, string>; // e.g., 'video': 'ffmpeg'
    globalPaths: string[];
}