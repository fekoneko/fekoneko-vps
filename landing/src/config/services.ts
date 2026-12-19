import { DOMAIN } from "@/config/environment";

export interface Service {
  title: string;
  containers: string[];
  addresses: ServiceAddress[];
}

export interface ServiceAddress {
  address: string;
  browserAccessible: boolean;
  description: string;
}

export const SERVICES: Service[] = [
  {
    title: "Wireguard",
    containers: ["wireguard", "wstunnel"],
    addresses: [
      {
        address: `https://wireguard.${DOMAIN}`,
        browserAccessible: true,
        description: "Admin web UI",
      },
      {
        address: `${DOMAIN}:51820/udp`,
        browserAccessible: false,
        description: "Regular Wireguard connection",
      },
      {
        address: `wss://wstunnel.${DOMAIN}:443`,
        browserAccessible: false,
        description: "Tunneled WebSocket connection",
      },
    ],
  },
  {
    title: "Drawpile Server",
    containers: ["drawpile"],
    addresses: [
      {
        address: `wss://drawpile.${DOMAIN}`,
        browserAccessible: false,
        description: "Secure WebSocket connection",
      },
      {
        address: `${DOMAIN}:27750/tcp`,
        browserAccessible: false,
        description: "Regular unencrypted connection",
      },
    ],
  },
  {
    title: "SearXNG",
    containers: ["searxng"],
    addresses: [
      {
        address: `https://searxng.${DOMAIN}`,
        browserAccessible: true,
        description: "Web UI",
      },
    ],
  },
  {
    title: "Vaultwarden",
    containers: ["vaultwarden"],
    addresses: [
      {
        address: `https://vaultwarden.${DOMAIN}`,
        browserAccessible: true,
        description: "Web UI",
      },
    ],
  },
  {
    title: "Girici",
    containers: ["girici"],
    addresses: [
      {
        address: `https://girici.${DOMAIN}`,
        browserAccessible: true,
        description: "Web UI",
      },
    ],
  },
  {
    title: "Nextcloud",
    containers: ["nextcloud"],
    addresses: [
      {
        address: `https://nextcloud.${DOMAIN}`,
        browserAccessible: true,
        description: "Web UI",
      },
    ],
  },
  {
    title: "Anki Sync Server",
    containers: ["anki"],
    addresses: [
      {
        address: `https://anki.${DOMAIN}`,
        browserAccessible: false,
        description: "Server URL",
      },
    ],
  },
  {
    title: "Video Room",
    containers: ["videoroom"],
    addresses: [
      {
        address: `https://videoroom.${DOMAIN}`,
        browserAccessible: true,
        description: "Web UI",
      },
    ],
  },
  {
    title: "Landing page",
    containers: ["landing"],
    addresses: [
      {
        address: `https://${DOMAIN}`,
        browserAccessible: true,
        description: "This page",
      },
    ],
  },
  {
    title: "Traefik Dashboard",
    containers: ["traefik"],
    addresses: [
      {
        address: `https://traefik.${DOMAIN}`,
        browserAccessible: true,
        description: "Web UI",
      },
    ],
  },
];
