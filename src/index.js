import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';
import prompts from 'prompts';
import { cyan, green, yellow, bold, dim, magenta, red } from 'kolorist';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const templatesDir = path.resolve(__dirname, '../templates');

/**
 * Detect package manager from npm_config_user_agent
 */
function detectPackageManager() {
  const userAgent = process.env.npm_config_user_agent;
  if (!userAgent) return 'npm';
  if (userAgent.startsWith('pnpm')) return 'pnpm';
  if (userAgent.startsWith('yarn')) return 'yarn';
  if (userAgent.startsWith('bun')) return 'bun';
  return 'npm';
}

export async function run() {
  console.log(`\n${bold(magenta('  ⚡ SNAPWELD'))} ${cyan('v1.0.0')}`);
  console.log(`${dim('  The Modern React Framework for Standalone Single-File Web Apps')}\n`);

  const argv = process.argv.slice(2);
  
  let targetDir = null;
  let templateArg = null;
  let pmArg = null;
  let installArg = null;
  let yesFlag = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-y' || arg === '--yes') {
      yesFlag = true;
    } else if (arg === '--template' && argv[i + 1]) {
      templateArg = argv[++i];
    } else if (arg === '--pm' && argv[i + 1]) {
      pmArg = argv[++i];
    } else if (arg === '--install') {
      installArg = true;
    } else if (arg === '--no-install' || arg === '--skip-install') {
      installArg = false;
    } else if (!arg.startsWith('-') && !targetDir) {
      targetDir = arg;
    }
  }

  const detectedPm = detectPackageManager();
  const defaultProjectName = 'snapweld-app';

  // Check if non-interactive
  const isTTY = process.stdin.isTTY;
  const isNonInteractive = yesFlag || (!isTTY && targetDir !== null);

  let answers = {};

  if (!isNonInteractive) {
    const questions = [];

    if (!targetDir) {
      questions.push({
        type: 'text',
        name: 'projectName',
        message: 'Project name:',
        initial: defaultProjectName,
        onState: (state) => {
          targetDir = String(state.value).trim() || defaultProjectName;
        },
      });
    }

    if (!templateArg) {
      questions.push({
        type: 'select',
        name: 'template',
        message: 'Select a template:',
        choices: [
          {
            title: `${green('Showcase')} ${dim('(Custom Router + Live Dashboard + Component Sandbox + Single HTML Inliner)')}`,
            value: 'template-react-showcase',
          },
          {
            title: `${cyan('Minimal')} ${dim('(Clean blank canvas + Custom Router + Single HTML Inliner)')}`,
            value: 'template-react-minimal',
          },
        ],
        initial: 0,
      });
    }

    if (!pmArg) {
      questions.push({
        type: 'select',
        name: 'packageManager',
        message: 'Select package manager:',
        choices: [
          { title: 'npm', value: 'npm' },
          { title: 'pnpm', value: 'pnpm' },
          { title: 'yarn', value: 'yarn' },
          { title: 'bun', value: 'bun' },
        ],
        initial: ['npm', 'pnpm', 'yarn', 'bun'].indexOf(detectedPm) >= 0 
          ? ['npm', 'pnpm', 'yarn', 'bun'].indexOf(detectedPm) 
          : 0,
      });
    }

    if (installArg === null) {
      questions.push({
        type: 'confirm',
        name: 'install',
        message: 'Install dependencies now?',
        initial: true,
      });
    }

    if (questions.length > 0) {
      try {
        answers = await prompts(questions, {
          onCancel: () => {
            console.log(`\n${red('✖')} Operation cancelled.\n`);
            process.exit(1);
          },
        });
      } catch (err) {
        console.error(err);
        process.exit(1);
      }
    }
  }

  const projectName = targetDir || answers.projectName || defaultProjectName;
  let selectedTemplate = templateArg 
    ? (templateArg === 'minimal' ? 'template-react-minimal' : 'template-react-showcase') 
    : (answers.template || 'template-react-showcase');

  const selectedPm = pmArg || answers.packageManager || detectedPm || 'npm';
  const shouldInstall = installArg !== null ? installArg : (answers.install !== undefined ? answers.install : false);

  const root = path.resolve(process.cwd(), projectName);

  if (fs.existsSync(root)) {
    const files = fs.readdirSync(root);
    if (files.length > 0) {
      console.log(`\n${red('✖')} Error: Directory "${projectName}" already exists and is not empty.\n`);
      process.exit(1);
    }
  } else {
    fs.mkdirSync(root, { recursive: true });
  }

  console.log(`\n${cyan('🚀 Scaffolding SnapWeld project in')} ${bold(root)}...`);

  const templateDir = path.join(templatesDir, selectedTemplate);

  function copy(src, dest) {
    const stat = fs.statSync(src);
    if (stat.isDirectory()) {
      if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
      }
      for (const file of fs.readdirSync(src)) {
        if (file === 'node_modules' || file === 'dist' || file === '.vite' || file === '.DS_Store') {
          continue;
        }
        const srcFile = path.resolve(src, file);
        const destFile = path.resolve(dest, file === '_gitignore' ? '.gitignore' : file);
        copy(srcFile, destFile);
      }
    } else {
      fs.copyFileSync(src, dest);
    }
  }

  // Copy template files
  copy(templateDir, root);

  // Update package.json name
  const pkgPath = path.join(root, 'package.json');
  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
    pkg.name = path.basename(root);
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  }

  console.log(`${green('✔')} Scaffolding complete!`);

  // Auto install if requested
  if (shouldInstall) {
    console.log(`\n${cyan(`📦 Installing dependencies using ${selectedPm}...`)}\n`);
    try {
      spawnSync(selectedPm, ['install'], {
        cwd: root,
        stdio: 'inherit',
        shell: true,
      });
      console.log(`\n${green('✔')} Dependencies installed successfully!`);
    } catch (e) {
      console.log(`\n${yellow('⚠️')} Automatic install failed. You can manually run "${selectedPm} install".`);
    }
  }

  // Done Guide
  console.log(`\n${bold(green('🎉 Your SnapWeld project is ready!'))}\n`);
  console.log('Next steps:');
  const relPath = path.relative(process.cwd(), root);
  if (relPath) {
    console.log(`  1. ${cyan(`cd ${relPath}`)}`);
  }
  if (!shouldInstall) {
    console.log(`  2. ${cyan(`${selectedPm} install`)}`);
    console.log(`  3. ${cyan(`${selectedPm} run dev`)}          ${dim('# Start local development server')}`);
    console.log(`  4. ${cyan(`${selectedPm} run build:single`)}  ${dim('# Weld into 1-File standalone HTML')}`);
  } else {
    console.log(`  2. ${cyan(`${selectedPm} run dev`)}          ${dim('# Start local development server')}`);
    console.log(`  3. ${cyan(`${selectedPm} run build:single`)}  ${dim('# Weld into 1-File standalone HTML')}`);
  }
  console.log(`\n${dim('To open the standalone single file:')}`);
  console.log(`  ${cyan(`open dist/index.html`)}\n`);
}
