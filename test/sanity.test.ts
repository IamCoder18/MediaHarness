import { discoverTool, REQUIRED_TOOLS } from '../src/core/discovery.js';
import { Ffmpeg } from '../src/tools/ffmpeg.js';
import { Ytdlp } from '../src/tools/ytdlp.js';

describe('MediaHarness Sanity Check', () => {
    it('should be able to discover required tools', () => {
        // Just test one tool to see if the mechanism works
        const ffmpegInfo = discoverTool('ffmpeg');
        expect(ffmpegInfo).toBeDefined();
        expect(ffmpegInfo.name).toBe('ffmpeg');
    });

    it('should instantiate tool wrappers without error if tools are available', () => {
        const ffmpegInfo = discoverTool('ffmpeg');
        if (ffmpegInfo.isAvailable) {
            const ffmpeg = new Ffmpeg(ffmpegInfo);
            expect(ffmpeg).toBeDefined();
            expect(ffmpeg.getVersion()).not.toBe('unknown');
        }

        const ytDlpInfo = discoverTool('yt-dlp');
        if (ytDlpInfo.isAvailable) {
            const ytdlp = new Ytdlp(ytDlpInfo);
            expect(ytdlp).toBeDefined();
            expect(ytdlp.getVersion()).not.toBe('unknown');
        }
    });

    it('should list all required tools in REQUIRED_TOOLS', () => {
        expect(REQUIRED_TOOLS).toContain('ffmpeg');
        expect(REQUIRED_TOOLS).toContain('yt-dlp');
        expect(REQUIRED_TOOLS).toContain('magick');
    });
});