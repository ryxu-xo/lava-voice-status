const { LavaVoiceStatusPlugin } = require('./work/plugin');

/**
 * LavaVoiceStatus - lava.ts plugin wrapper
 * Usage:
 *   const plugin = new LavaVoiceStatusPlugin(botClient, options);
 *   manager.use({
 *     name: 'LavaVoiceStatus',
 *     onEvent(event, ...args) {
 *       // Listen for trackStart/trackEnd and call plugin.setVoiceStatus/clearVoiceStatus
 *     }
 *   });
 */
module.exports = { LavaVoiceStatusPlugin };