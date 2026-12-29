import { spawn, type ChildProcess } from 'node:child_process';
import readline from 'node:readline';

type WorkerReply = {
  ok: boolean;
  event?: string;
  error?: string;
  id?: string;
  outWav?: string;
  durationSec?: number;
};

export class TtsWorker {
  private proc: ChildProcess;
  private rl: readline.Interface;
  private queue: Promise<void> = Promise.resolve();

  constructor(python: string, workerScript: string) {
    this.proc = spawn(python, [workerScript], {
      stdio: ['pipe', 'pipe', 'inherit'],
      windowsHide: true,
    });
    if (!this.proc.stdout || !this.proc.stdin) {
      throw new Error('TTS worker requires stdin/stdout');
    }
    this.rl = readline.createInterface({ input: this.proc.stdout });
  }

  private send(req: Record<string, unknown>): Promise<WorkerReply> {
    const promise = this.queue.then(
      () =>
        new Promise<WorkerReply>((resolve, reject) => {
          const onLine = (line: string) => {
            const trimmed = line.trim();
            if (!trimmed.startsWith('{')) return;
            try {
              const msg = JSON.parse(trimmed) as WorkerReply;
              this.rl.off('line', onLine);
              if (msg.ok) resolve(msg);
              else reject(new Error(msg.error ?? 'Worker error'));
            } catch (e) {
              this.rl.off('line', onLine);
              reject(e);
            }
          };
          this.rl.on('line', onLine);
          this.proc.stdin!.write(`${JSON.stringify(req)}\n`);
        }),
    );
    this.queue = promise.then(
      () => undefined,
      () => undefined,
    );
    return promise;
  }

  init(payload: Record<string, unknown>): Promise<WorkerReply> {
    return this.send({ cmd: 'init', ...payload });
  }

  setVoice(payload: Record<string, unknown>): Promise<WorkerReply> {
    return this.send({ cmd: 'set_voice', ...payload });
  }

  generate(id: string, text: string, seed: number, outWav: string): Promise<WorkerReply> {
    return this.send({ cmd: 'generate', id, text, seed, outWav });
  }

  async shutdown(): Promise<void> {
    await this.send({ cmd: 'shutdown' });
    this.rl.close();
    this.proc.stdin?.end();
    await new Promise<void>((resolve) => {
      this.proc.on('close', () => resolve());
    });
  }
}