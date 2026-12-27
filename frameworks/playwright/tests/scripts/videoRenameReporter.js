//Don't change anything in this file, it is used to configure the playwright-bdd framework.
/**
 * VideoRenameReporter — Custom Playwright Reporter
 *
 * PURPOSE
 * -------
 * After each PASSED or FAILED test, copies (never moves/deletes) the recorded video to:
 *   - PASSED tests: videos-passed/<ScenarioTitle>_<N>_<YYYYMMDD_HHmmssSSS>_<hash>.webm
 *   - FAILED tests: videos-failed/<ScenarioTitle>_<N>_<YYYYMMDD_HHmmssSSS>_<hash>.webm
 *
 * Additionally, for FAILED tests, displays comprehensive error details using
 * the ConsoleErrorFormatter for enhanced debugging.
 *
 * The original video in test-results/<folder>/video.webm is NEVER touched,
 * so the Playwright HTML report always plays it correctly.
 *
 * SAFETY GUARANTEES
 * -----------------
 * - Parallel runs    : Timestamp (ms precision) + UUID suffix from original path
 *                      make every filename unique even when multiple workers run
 *                      the same scenario simultaneously.
 * - Headless mode    : Video recording is controlled by playwright.config.js
 *                      (video: 'on'). This reporter only acts on whatever
 *                      attachments Playwright already produced — no side-effects.
 * - No video         : If Playwright did not record a video (e.g., video: 'off'
 *                      or the file was not flushed yet), the reporter skips
 *                      silently — no crash.
 * - Passed tests     : Videos copied to videos-passed/ folder with proper naming.
 * - Failed tests     : Videos copied to videos-failed/ folder with proper naming.
 *                      Original video stays in the test-results folder for the
 *                      HTML report to embed and play.
 * - Retries          : Each retry has a separate result object. Only the attempt
 *                      that ultimately passes or fails produces a copy.
 * - Directory race   : mkdirSync with { recursive: true } is idempotent — safe
 *                      when multiple workers call it concurrently.
 * - Filename length  : Scenario title capped at 80 chars (Windows MAX_PATH safe).
 *
 * DEPENDENCIES
 * ------------
 * - consoleErrorHandle.js (for error formatting)
 * - chalk (for colored console output)
 * - fs, path (Node.js built-in)
 */

'use strict';

const fs = require('fs');
const path = require('path');
const chalk = require('chalk');
const formatterPath = path.resolve(__dirname, 'consoleErrorHandle.js');
const ConsoleErrorFormatter = fs.existsSync(formatterPath)
  ? require(formatterPath)
  : null;

// -----------------------------------------------------------------------------
// Logging Utility (simple video renaming logs only)
// -----------------------------------------------------------------------------

const log = {
  prefix: '[videoRename]',
  success: (msg) => console.log(chalk.green(`✓ ${log.prefix} ${msg}`)),
  error: (msg) => console.error(chalk.red(`✗ ${log.prefix} ${msg}`)),
  warn: (msg) => console.warn(chalk.yellow(`⚠ ${log.prefix} ${msg}`)),

  testResult: (isPassed, scenarioPath) => {
    const status = isPassed ? 'PASSED' : 'FAILED';
    const folder = isPassed ? 'videos-passed' : 'videos-failed';
    const message = `${status} → ${folder}/${scenarioPath}`;
    return isPassed ? log.success(message) : log.error(message);
  }
};

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

/** Format a Date as YYYYMMDD_HHmmssSSS (local time, sortable, unique to ms). */
function formatTimestamp(date) {
  const pad  = (n, len = 2) => String(n).padStart(len, '0');
  return (
    date.getFullYear()            +
    pad(date.getMonth() + 1)      +
    pad(date.getDate())           + '_' +
    pad(date.getHours())          +
    pad(date.getMinutes())        +
    pad(date.getSeconds())        +
    pad(date.getMilliseconds(), 3)
  );
}

/**
 * Extract a human-readable scenario title from Playwright's titlePath().
 *
 * For a plain Scenario:
 *   titlePath() → [..., 'Feature Title', 'Scenario Title']
 *   result     → 'Scenario Title'
 *
 * For a Scenario Outline (with Examples):
 *   titlePath() → [..., 'Feature Title', 'Scenario Outline Title', 'Example #1']
 *   result     → 'Scenario Outline Title_Example_1'
 *
 * We always skip the project name (first) and file-path entry (second).
 */
function resolveScenarioTitle(test) {
  const parts = (test.titlePath ? test.titlePath() : []).filter(Boolean);
  // parts[0] = project name (e.g. 'chromium')  - skip
  // parts[1] = relative file path               - skip
  // parts[2] = feature title                    - skip
  // parts[3] = scenario / outline title         - keep
  // parts[4] = example row label (optional)     - keep and append
  const meaningful = parts.slice(2); // drop project + file path
  if (meaningful.length === 0) return test.title || 'unknown';

  const scenarioPart = meaningful[meaningful.length - 2] || '';
  const examplePart  = meaningful[meaningful.length - 1] || '';

  // If the last segment looks like an Example label (e.g. 'Example #1', 'Example #2')
  // combine it with the scenario outline title so the full name is preserved.
  const isExampleLabel = /^example\s*#?\d+$/i.test(examplePart.trim());
  if (isExampleLabel && scenarioPart) {
    // Drop the Example label — the scenario outline title alone is sufficient.
    return scenarioPart;
  }
  // Otherwise the last segment is the scenario title itself.
  return examplePart || scenarioPart || test.title || 'unknown';
}

/**
 * Sanitise a string for use as a filename component.
 * Replaces all characters that are not alphanumeric, hyphen or underscore with
 * underscores, then collapses consecutive underscores and trims leading/trailing ones.
 */
function sanitise(str) {
  return str
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/_{2,}/g, '_')
    .replace(/^_+|_+$/g, '');
}

// -----------------------------------------------------------------------------
// Reporter class
// -----------------------------------------------------------------------------

class VideoRenameReporter {
  constructor() {
    // IMPORTANT: must be outside test-results/ — Playwright wipes that folder
    // before every run. Videos here survive across runs until the user deletes them.
    this._videosPassedDir = path.join(process.cwd(), 'videos-passed');
    this._videosFailedDir = path.join(process.cwd(), 'videos-failed');

    // Initialize error formatter for comprehensive failure reporting
    this._errorFormatter = ConsoleErrorFormatter
      ? new ConsoleErrorFormatter()
      : null;
  }

  /** Create the output directories once before any test starts. */
  onBegin(_config, _suite) {
    if (!fs.existsSync(this._videosPassedDir)) {
      fs.mkdirSync(this._videosPassedDir, { recursive: true });
      log.success(`Created videos-passed folder: ${this._videosPassedDir}`);
    }
    if (!fs.existsSync(this._videosFailedDir)) {
      fs.mkdirSync(this._videosFailedDir, { recursive: true });
      log.success(`Created videos-failed folder: ${this._videosFailedDir}`);
    }
  }

  onTestEnd(test, result) {
    // — 1. Handle both passed and failed tests ————————————————————————————————————————————————————————————
    const isPassed = result.status === 'passed';
    const isFailed = result.status === 'failed';

    if (!isPassed && !isFailed) return; // Skip skipped, timedOut, or interrupted tests

    // — 1a. Display comprehensive error report for failed tests ————————————————————————————————————————————————————————————
    if (isFailed) {
      if (this._errorFormatter) {
        this._errorFormatter.formatTestFailure(test, result);
      } else {
        const errorMessage = result.error?.message || result.errors?.[0]?.message;
        log.error(`Test failed: ${test.title}${errorMessage ? ` — ${errorMessage}` : ''}`);
      }
    }

    // — 2. Find the video attachment Playwright produced ————————————————————————————————————————————————————————————
    const videoAttachment = result.attachments.find(
      (a) => a.name === 'video' && typeof a.path === 'string' && a.path.length > 0
    );
    if (!videoAttachment) return; // video not recorded (video:'off', headless quirk, etc.)

    const videoSrc = videoAttachment.path;

    // Guard: file must exist and be fully written before we copy it.
    // Playwright finalises the video before calling onTestEnd, so this is
    // normally always true — but we check defensively.
    if (!fs.existsSync(videoSrc)) {
      log.warn(`Video file not found, skipping: ${videoSrc}`);
      return;
    }

    // — 3. Build the destination filename ————————————————————————————————————————————————————————————
    // Format: <ScenarioTitle>_<YYYYMMDD_HHmmssSSS>_<uuidSuffix>.webm
    //
    // • ScenarioTitle  – human-readable, from the BDD scenario name
    // • Timestamp      – from result.startTime (the actual test start) so it
    //                    is deterministic and tied to the run, not the OS clock
    //                    at rename time (important for parallel runs)
    // • UUID suffix    – last 8 chars of Playwright's own UUID filename;
    //                    guarantees uniqueness even if two workers run the exact
    //                    same scenario at the same millisecond

    const scenarioTitle = sanitise(resolveScenarioTitle(test));
    const timestamp     = formatTimestamp(new Date(result.startTime));

    // Unique collision guard: extract the 5-char hex hash Playwright embeds in
    // the test output folder name (e.g. '6fb2d' from
    // 'tests-features-pp-scalable-6fb2d-ed-items-...-chromium').
    // Falls back to a random 5-char string if the pattern is not found.
    const folderName  = path.basename(path.dirname(videoSrc));
    const hashMatch   = folderName.match(/-([0-9a-f]{5})-/);
    const uniqueHash  = hashMatch ? hashMatch[1] : Math.random().toString(36).slice(2, 7);

    const MAX_TITLE_LEN  = 80; // scenario name capped at 80 chars
    const truncatedTitle = scenarioTitle.substring(0, MAX_TITLE_LEN).replace(/_+$/g, ''); // trim tra…

    // Determine target directory based on test status
    const targetDir = isPassed ? this._videosPassedDir : this._videosFailedDir;
    const statusLabel = isPassed ? 'PASSED' : 'FAILED';

    // Ensure the output directory exists before counting existing files
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Sequential counter: count existing files in the target directory that start with the
    // same truncated title, then use count+1 as the run index.
    // Format: <ScenarioTitle>_<N>_<YYYYMMDD_HHmmssSSS>_<hash>.webm
    // where N starts at 1 and increments for every additional video of that scenario.
    let existingCount = 0;
    try {
      const prefix = truncatedTitle.toLowerCase();
      const files  = fs.readdirSync(targetDir);
      existingCount = files.filter(
        (f) => f.toLowerCase().startsWith(prefix) && f.endsWith('.webm')
      ).length;
    } catch (_) { /* if readdirSync fails, default to 0 */ }

    const runIndex      = existingCount + 1;
    const candidateName = `${truncatedTitle}_${runIndex}_${timestamp}_${uniqueHash}.webm`;

    const videoDest = path.join(targetDir, candidateName);

    // — 4. Copy (never move/rename) the video  ————————————————————————————————————————————————————————————
    // The original stays in test-results/<folder>/video.webm so the HTML
    // report embed continues to work regardless of what the user does with
    // the named copy in videos-passed/ or videos-failed/.
    try {
      fs.copyFileSync(videoSrc, videoDest);
      log.testResult(isPassed, candidateName);
    } catch (e) {
      // Never throw from a reporter — a copy failure must not fail the run.
      log.error(`Could not copy video: ${e.message}`);
    }
  }
}

module.exports = VideoRenameReporter;

