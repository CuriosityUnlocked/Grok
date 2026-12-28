import JSZip from "jszip";
import authSource from "../../channel-kit/auth-once.mjs.txt?raw";
import gitignore from "../../channel-kit/gitignore.txt?raw";
import pkg from "../../channel-kit/package.json?raw";
import readme from "../../channel-kit/README.md?raw";
import runSource from "../../channel-kit/run.mjs.txt?raw";
import workflowSource from "../../channel-kit/workflow.yml.txt?raw";
import { cronFor, type Cadence, type NicheId, type Privacy, type ShortItem, type VoiceId } from "@/lib/content";

export type KitSnapshot = {
  name: string;
  handle: string;
  niche: NicheId;
  voice: VoiceId;
  privacy: Privacy;
  hourLocal: number;
  cadence: Cadence;
  armed: boolean;
  queue: ShortItem[];
};

function scheduleBlock(snapshot: KitSnapshot): string {
  const cron = cronFor(snapshot.hourLocal, snapshot.cadence);
  if (snapshot.armed) {
    return `schedule:\n    - cron: "${cron}"`;
  }
  return [
    "# Schedule is off. Turn it on in Shortline and download again,",
    "# or uncomment the next two lines.",
    "# schedule:",
    `#   - cron: "${cron}"`,
  ].join("\n  ");
}

export function buildKitFiles(snapshot: KitSnapshot): { path: string; contents: string }[] {
  const channel = {
    name: snapshot.name,
    handle: snapshot.handle,
    niche: snapshot.niche,
    voice: snapshot.voice,
    privacy: snapshot.privacy,
    cadence: snapshot.cadence,
    hourLocal: snapshot.hourLocal,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    cron: cronFor(snapshot.hourLocal, snapshot.cadence),
    madeForKids: false,
  };
  const queue = {
    items: snapshot.queue.map((item) => ({
      id: item.id,
      title: item.title,
      caption: item.caption,
      tags: item.tags,
      status: item.status,
      beats: item.beats.map(({ kicker, line, say }) => ({ kicker, line, say })),
    })),
  };
  const workflow = workflowSource.replace("__SCHEDULE__", scheduleBlock(snapshot));
  return [
    { path: "README.md", contents: readme },
    { path: "package.json", contents: pkg.endsWith("\n") ? pkg : `${pkg}\n` },
    { path: ".gitignore", contents: gitignore.endsWith("\n") ? gitignore : `${gitignore}\n` },
    { path: "channel.json", contents: `${JSON.stringify(channel, null, 2)}\n` },
    { path: "queue.json", contents: `${JSON.stringify(queue, null, 2)}\n` },
    { path: ".github/workflows/publish-short.yml", contents: workflow.endsWith("\n") ? workflow : `${workflow}\n` },
    { path: "scripts/run.mjs", contents: runSource },
    { path: "scripts/auth-once.mjs", contents: authSource },
  ];
}

export async function downloadKit(snapshot: KitSnapshot): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder("shortline-channel");
  if (!folder) throw new Error("Could not build the zip");
  for (const file of buildKitFiles(snapshot)) {
    folder.file(file.path, file.contents);
  }
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "shortline-channel.zip";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
