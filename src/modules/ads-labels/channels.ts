export const CHANNELS = [
  { id: "instagram", label: "Instagram" },
  { id: "facebook", label: "Facebook" },
  { id: "tiktok", label: "TikTok" },
  { id: "x", label: "X (Twitter)" },
  { id: "website", label: "Website" },
  { id: "email_sms", label: "Email / SMS / direct message" },
  { id: "billboard", label: "Billboard" },
  { id: "print", label: "Print (flyer, magazine, mailer)" },
  { id: "radio_tv", label: "Radio / TV / streaming" },
  { id: "transit", label: "Transit (bus, airport, shelter)" },
  { id: "in_store", label: "In-store signage / menu" },
  { id: "event", label: "Event / sponsorship" },
  { id: "packaging", label: "Packaging / label / jar" },
] as const;

export type ChannelId = (typeof CHANNELS)[number]["id"];
export const channelLabel = (id: string) => CHANNELS.find((c) => c.id === id)?.label ?? id;
