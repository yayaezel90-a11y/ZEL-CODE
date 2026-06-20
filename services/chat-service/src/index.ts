export class ChatService {
  readonly description = 'Chats, messages, threads, attachments, exports, context retrieval, and streaming responses.';

  async startChat() {
    return { service: 'chat-service', action: 'startChat', status: 'planned' };
  }

  async sendMessage() {
    return { service: 'chat-service', action: 'sendMessage', status: 'planned' };
  }

  async attachFile() {
    return { service: 'chat-service', action: 'attachFile', status: 'planned' };
  }

  async streamResponse() {
    return { service: 'chat-service', action: 'streamResponse', status: 'planned' };
  }

  async exportConversation() {
    return { service: 'chat-service', action: 'exportConversation', status: 'planned' };
  }

}
