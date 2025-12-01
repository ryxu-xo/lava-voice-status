import { Client } from 'discord.js';

export interface LavaVoiceStatusPluginOptions {
  template?: string;
  endpoint?: string;
}

export declare class LavaVoiceStatusPlugin {
  constructor(botClient: Client, options?: LavaVoiceStatusPluginOptions);
  setVoiceStatus(channelId: string, trackInfo: Record<string, any>, reason?: string): Promise<void>;
  clearVoiceStatus(channelId: string, reason?: string): Promise<void>;
  formatStatus(trackInfo?: Record<string, any>): string;
}
