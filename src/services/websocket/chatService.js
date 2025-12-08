import axios from 'axios';

/**
 * Service for managing WebSocket chat connections
 */
export class ChatService {
  constructor() {
    this.socket = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
  }

  /**
   * Connect to WebSocket server
   * @param {Object} callbacks - Object with callback functions
   * @param {Function} callbacks.onOpen - Called when connection opens
   * @param {Function} callbacks.onMessage - Called when message received
   * @param {Function} callbacks.onError - Called on error
   * @param {Function} callbacks.onClose - Called when connection closes
   */
  async connect(callbacks = {}) {
    try {
      // Wake up the backend (if needed)
      // await fetch('https://notebackend-wrqt.onrender.com/ping');

      // Close existing socket if still open
      if (this.socket && this.socket.readyState !== WebSocket.CLOSED) {
        this.disconnect();
        await new Promise(resolve => {
          if (this.socket) {
            this.socket.onclose = () => resolve();
          } else {
            resolve();
          }
        });
      }

      // Create new WebSocket instance
      // this.socket = new WebSocket('wss://notebackend-wrqt.onrender.com');
      
      // For now, WebSocket is disabled (commented out in original code)
      // Uncomment and configure when ready to use
      
      if (this.socket) {
        this.socket.onopen = () => {
          console.log('WebSocket connected');
          this.reconnectAttempts = 0;
          if (callbacks.onOpen) callbacks.onOpen();
        };

        this.socket.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (callbacks.onMessage) callbacks.onMessage(data);
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };

        this.socket.onerror = (error) => {
          console.error('WebSocket error:', error);
          if (callbacks.onError) callbacks.onError(error);
        };

        this.socket.onclose = () => {
          console.log('WebSocket closed');
          if (callbacks.onClose) callbacks.onClose();
          
          // Attempt to reconnect
          if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            setTimeout(() => this.connect(callbacks), 3000);
          }
        };
      }
    } catch (err) {
      console.error('WebSocket connection error:', err);
      if (callbacks.onError) callbacks.onError(err);
    }
  }

  /**
   * Disconnect from WebSocket
   */
  disconnect() {
    if (this.socket) {
      this.socket.onopen = null;
      this.socket.onclose = null;
      this.socket.onerror = null;
      this.socket.onmessage = null;
      this.socket.close();
      this.socket = null;
    }
  }

  /**
   * Send message through WebSocket
   * @param {Object} payload - Message payload
   */
  send(payload) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(payload));
    } else {
      console.error('WebSocket is not initialized or not open.');
    }
  }

  /**
   * Get chat history from API
   * @returns {Promise<Object>} Chat data
   */
  async getChat() {
    try {
      const response = await axios.get('https://notebackend4.onrender.com/chat/getchat/', {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });
      return {
        success: true,
        chat: response.data.chat,
        key: response.data.key,
        loadedMessages: response.data.chat.slice(-40)
      };
    } catch (error) {
      console.error('Error fetching Chat:', error);
      return {
        success: false,
        error: error.message,
        chat: [],
        loadedMessages: []
      };
    }
  }

  /**
   * Create and send a chat message
   * @param {Object} messageData - Message data
   * @param {string} messageData.chat - Chat text
   * @param {string} messageData.key - Session key
   * @param {string} messageData.name - User name
   * @param {boolean} messageData.mouse - Mouse detected
   * @param {boolean} messageData.touch - Touch device
   * @param {boolean} messageData.chatBotActive - Chat bot active
   */
  createChat(messageData) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.send(messageData);
      return true;
    }
    console.error('WebSocket is not initialized.');
    return false;
  }
}

// Export singleton instance
export const chatService = new ChatService();

