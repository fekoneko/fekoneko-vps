import { readdir } from "node:fs/promises";
import { createConnection } from "node:net";
import { clearTimeout } from "node:timers";

type DockerPsProberSubscriber = (runningContainers: string[]) => void;

class DockerPsProber {
  private runningContainers: string[] = [];
  private subscribers = new Set<DockerPsProberSubscriber>();
  private timer: NodeJS.Timeout | null = null;
  private readonly refreshInterval = 10_000;

  constructor() {
    this.refresh();
  }

  refresh() {
    const connection = createConnection("/run/docker-ps-prober.sock");

    connection.on("data", (data) => {
      const containers = data.toString().trimEnd().split("\n");
      
      if (
        this.runningContainers.length !== containers.length ||
        this.runningContainers.some((c, i) => c !== containers[i])
      ) {
        this.subscribers.forEach((subscriber) => subscriber(containers));
        this.runningContainers = containers;
      }
    });
  }

  subscribe(subscriber: DockerPsProberSubscriber) {
    this.subscribers.add(subscriber);
    subscriber(this.runningContainers);

    if (!this.timer) {
      this.refresh();

      const timer = setInterval(() => {
        if (this.subscribers.size > 0) {
          this.refresh();
        } else {
          clearTimeout(timer);
          this.timer = null;
        }
      }, this.refreshInterval);

      this.timer = timer;
    }
  }

  unsubscribe(subscriber: DockerPsProberSubscriber) {
    this.subscribers.delete(subscriber);
  }
}

const dockerPsProber = new DockerPsProber();

const fileRoutes: Bun.Serve.Options<undefined, string>["routes"] = {};
for (const path of await readdir("./dist", { recursive: true })) {
  const formattedPath = "/" + path.replace(/\.local$|index\.html$|\.html$/, "");
  fileRoutes[formattedPath] = Bun.file(`./dist/${path}`);
}

const server = Bun.serve<DockerPsProberSubscriber | null, string>({
  port: 3000,

  routes: {
    ...fileRoutes,
    "/ws": (req, server) => {
      if (!server.upgrade(req, { data: null }))
        return new Response("Upgrade failed", { status: 500 });
    },
    "/*": Response.redirect("/"),
  },

  websocket: {
    open(ws) {
      const subscriber: DockerPsProberSubscriber = (runningContainers) =>
        ws.send(JSON.stringify(runningContainers));

      dockerPsProber.subscribe(subscriber);
      ws.data = subscriber;
    },

    message: () => {},

    close(ws) {
      const subscriber = ws.data;
      if (subscriber) dockerPsProber.unsubscribe(subscriber);
    },
  },
});

console.log(`Server running at ${server.url}`);
