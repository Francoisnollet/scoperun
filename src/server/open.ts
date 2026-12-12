import { spawn } from 'node:child_process';

/** Open a URL in the default browser, without extra dependencies. */
export function openBrowser(url: string): void {
  if (process.env.SCOPERUN_NO_OPEN === '1') return;
  try {
    let child;
    if (process.platform === 'win32') {
      child = spawn('cmd', ['/c', 'start', '""', `"${url}"`], { windowsVerbatimArguments: true, detached: true, stdio: 'ignore', windowsHide: true });
    } else if (process.platform === 'darwin') {
      child = spawn('open', [url], { detached: true, stdio: 'ignore' });
    } else {
      child = spawn('xdg-open', [url], { detached: true, stdio: 'ignore' });
    }
    child.on('error', () => { /* the URL is printed anyway */ });
    child.unref();
  } catch { /* the URL is printed anyway */ }
}
