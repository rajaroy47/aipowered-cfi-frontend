// src/api/chatApi.js

import api from './axios';

export const chatApi = {
  /**
   * Send a message to the site-wide AI advisor
   * @param {string} message
   * @param {Array<{role: 'user'|'assistant', text: string}>} history
   */
  sendMessage: (message, history = []) => {
    return api.post('/api/chat/message', { message, history });
  },
};
