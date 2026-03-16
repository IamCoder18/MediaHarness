import inquirer from 'inquirer';
import chalk from 'chalk';
import { discoverTool } from '../core/discovery.js';
import { Ffmpeg } from '../tools/ffmpeg.js';
import { Ytdlp } from '../tools/ytdlp.js';
export async function runTui() {
    console.log(chalk.bold.blue('Welcome to MediaHarness'));
    const { action } = await inquirer.prompt([{
            type: 'list',
            name: 'action',
            message: 'What would you like to do?',
            choices: [
                { name: 'Check Tool Status', value: 'status' },
                { name: 'Download Media (yt-dlp)', value: 'download' },
                { name: 'Transcode Media (FFmpeg)', value: 'transcode' },
                { name: 'Exit', value: 'exit' }
            ]
        }]);
    if (action === 'status') {
        const ffmpegInfo = discoverTool('ffmpeg');
        console.log(`FFmpeg: ${ffmpegInfo.isAvailable ? chalk.green('Available') : chalk.red('Missing')} (${ffmpegInfo.version})`);
        const ytDlpInfo = discoverTool('yt-dlp');
        console.log(`yt-dlp: ${ytDlpInfo.isAvailable ? chalk.green('Available') : chalk.red('Missing')} (${ytDlpInfo.version})`);
    }
    else if (action === 'download') {
        const ytDlpInfo = discoverTool('yt-dlp');
        if (!ytDlpInfo.isAvailable) {
            console.error(chalk.red('yt-dlp is not available. Please install it.'));
            return;
        }
        const { url, output } = await inquirer.prompt([
            { type: 'input', name: 'url', message: 'Enter URL to download:' },
            { type: 'input', name: 'output', message: 'Enter output filename (optional):' }
        ]);
        console.log(chalk.yellow(`Downloading ${url}...`));
        const ytdlp = new Ytdlp(ytDlpInfo);
        const options = {};
        if (output)
            options.output = output;
        const success = ytdlp.download(url, options);
        if (success) {
            console.log(chalk.green('Download complete.'));
        }
        else {
            console.log(chalk.red('Download failed.'));
        }
    }
    else if (action === 'transcode') {
        const ffmpegInfo = discoverTool('ffmpeg');
        if (!ffmpegInfo.isAvailable) {
            console.error(chalk.red('FFmpeg is not available. Please install it.'));
            return;
        }
        const { input, output } = await inquirer.prompt([
            { type: 'input', name: 'input', message: 'Enter input filename:' },
            { type: 'input', name: 'output', message: 'Enter output filename:' }
        ]);
        console.log(chalk.yellow(`Transcoding ${input} to ${output}...`));
        const ffmpeg = new Ffmpeg(ffmpegInfo);
        const success = ffmpeg.transcode(input, output);
        if (success) {
            console.log(chalk.green('Transcoding complete.'));
        }
        else {
            console.log(chalk.red('Transcoding failed.'));
        }
    }
    else if (action === 'exit') {
        console.log('Goodbye!');
        process.exit(0);
    }
}
