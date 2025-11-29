import { Sandbox as CFSandbox, getSandbox } from "@cloudflare/sandbox";

export class Sandbox extends CFSandbox {
  async runSomething() {
    const process = await this.startProcess("echo 123", {
      onOutput(stream, data) {
        console.log(stream, data);
      },
      onError(error) {
        console.error(error);
      },
      onExit(status) {
        console.log(status);
      },
      onStart(process) {
        console.log(`Process started: ${process.pid}`);
      },
    });

    console.log("logs", await process.getLogs());

    return "ran command";
  }
}

export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext) {
    const sandbox = getSandbox(
      env.Sandbox,
      "some-name"
    ) as unknown as DurableObjectNamespace<Sandbox>;

    const result = await sandbox.runSomething();
    return new Response(result);
  },
};
