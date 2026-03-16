import { Command } from 'commander';
import { discoverTool } from '../core/discovery.js';
import { Ffmpeg } from '../tools/ffmpeg.js';
import { Ytdlp } from '../tools/ytdlp.js';
const program = new Command();
program
    .name('mediaharness')
    .description('A unified multimedia processing suite')
    .version('1.0.0');
program.command('status')
    .description('Check the status of required tools')
    .action(() => {
    const ffmpegInfo = discoverTool('ffmpeg');
    console.log(`FFmpeg: ${ffmpegInfo.isAvailable ? 'Available' : 'Missing'} (${ffmpegInfo.version})`);
    const ytDlpInfo = discoverTool('yt-dlp');
    console.log(`yt-dlp: ${ytDlpInfo.isAvailable ? 'Available' : 'Missing'} (${ytDlpInfo.version})`);
});
program.command('download')
    .description('Download media using yt-dlp')
    .argument('<url>', 'URL to download')
    .option('-o, --output <file>', 'Output file name')
    .action((url, options) => {
    const ytDlpInfo = discoverTool('yt-dlp');
    if (!ytDlpInfo.isAvailable) {
        console.error('yt-dlp is not available. Please install it.');
        process.exit(1);
    }
    const ytdlp = new Ytdlp(ytDlpInfo);
    console.log(`Downloading ${url}...`);
    const success = ytdlp.download(url, options);
    if (success) {
        console.log('Download complete.');
    }
    else {
        console.error('Download failed.');
        process.exit(1);
    }
});
program.command('transcode')
    .description('Transcode media using FFmpeg')
    .argument('<input>', 'Input file')
    .argument('<output>', 'Output file')
    .option('-vc, --vcodec <codec>', 'Video codec')
    .option('-ac, --acodec <codec>', 'Audio codec')
    .action((input, output, options) => {
    const ffmpegInfo = discoverTool('ffmpeg');
    if (!ffmpegInfo.isAvailable) {
        console.error('FFmpeg is not available. Please install it.');
        process.exit(1);
    }
    const ffmpeg = new Ffmpeg(ffmpegInfo);
    console.log(`Transcoding ${input} to ${output}...`);
    const success = ffmpeg.transcode(input, output, options);
    if (success) {
        console.log('Transcoding complete.');
    }
    else {
        console.error('Transcoding failed.');
        process.exit(1);
    }
});
export function runCli(argv) {
    program.parse(argv);
}
