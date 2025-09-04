// Help Center JavaScript

class HelpCenter {
    constructor() {
        this.currentAgent = null;
        this.clientInfo = null;
        this.messages = [];
        this.isTyping = false;
        this.typingTimeout = null;
        
        this.initializeElements();
        this.bindEvents();
        this.loadInitialData();
    }

    initializeElements() {
        // Agent selection elements
        this.agentSelection = document.getElementById('agentSelection');
        this.clientForm = document.getElementById('clientForm');
        this.chatInterface = document.getElementById('chatInterface');
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendMessage');
        this.attachButton = document.getElementById('attachFile');
        this.fileInput = document.getElementById('fileInput');
        this.endChatButton = document.getElementById('endChat');
        this.chatForm = document.getElementById('chatForm');
        
        // Agent info elements
        this.chatAgentAvatar = document.getElementById('chatAgentAvatar');
        this.chatAgentName = document.getElementById('chatAgentName');
        this.chatAgentStatus = document.getElementById('chatAgentStatus');
        
        // Form elements
        this.clientNameInput = document.getElementById('clientName');
        this.clientEmailInput = document.getElementById('clientEmail');
        this.clientSubjectInput = document.getElementById('clientSubject');
    }

    bindEvents() {
        // Agent selection
        document.querySelectorAll('.agent-option').forEach(option => {
            option.addEventListener('click', (e) => this.selectAgent(e));
        });

        // Client form submission
        this.chatForm.addEventListener('submit', (e) => this.handleClientForm(e));

        // Message sending
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // File attachment
        this.attachButton.addEventListener('click', () => this.fileInput.click());
        this.fileInput.addEventListener('change', (e) => this.handleFileAttachment(e));

        // End chat
        this.endChatButton.addEventListener('click', () => this.endChat());

        // Message editing
        this.chatMessages.addEventListener('click', (e) => {
            if (e.target.closest('.message-actions')) {
                this.handleMessageAction(e);
            }
        });

        // Sidebar interactions
        document.querySelectorAll('.dept-head-card, .support-card, .care-agent').forEach(card => {
            card.addEventListener('click', (e) => this.handleSidebarCardClick(e));
        });
    }

    loadInitialData() {
        // Simulate loading agent data
        this.updateAgentStatuses();
        
        // Set up periodic status updates
        setInterval(() => this.updateAgentStatuses(), 30000); // Update every 30 seconds
    }

    selectAgent(event) {
        const agentCard = event.currentTarget;
        const agentId = agentCard.dataset.agent;
        
        // Store agent info
        this.currentAgent = {
            id: agentId,
            name: agentCard.querySelector('h6').textContent,
            role: agentCard.querySelector('p').textContent,
            avatar: agentCard.querySelector('img').src,
            status: agentCard.querySelector('.status-badge').textContent
        };

        // Hide agent selection and show client form
        this.agentSelection.style.display = 'none';
        this.clientForm.style.display = 'block';
        
        // Add animation
        this.clientForm.classList.add('fade-in');
    }

    handleClientForm(event) {
        event.preventDefault();
        
        // Get form data
        const clientName = this.clientNameInput.value.trim();
        const clientEmail = this.clientEmailInput.value.trim();
        const subject = this.clientSubjectInput.value.trim();
        
        if (!clientName || !clientEmail) {
            this.showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        // Store client info
        this.clientInfo = {
            name: clientName,
            email: clientEmail,
            subject: subject
        };
        
        // Initialize chat
        this.initializeChat();
    }

    initializeChat() {
        // Hide client form and show chat interface
        this.clientForm.style.display = 'none';
        this.chatInterface.style.display = 'flex';
        
        // Update chat header
        this.chatAgentAvatar.src = this.currentAgent.avatar;
        this.chatAgentName.textContent = this.currentAgent.name;
        this.chatAgentStatus.textContent = this.currentAgent.status;
        
        // Add welcome message
        this.addMessage({
            type: 'agent',
            text: `Hello ${this.clientInfo.name}! I'm ${this.currentAgent.name}, your ${this.currentAgent.role.toLowerCase()}. How can I help you today?`,
            timestamp: new Date(),
            avatar: this.currentAgent.avatar
        });
        
        // Focus on message input
        this.messageInput.focus();
        
        // Add animation
        this.chatInterface.classList.add('fade-in');
    }

    sendMessage() {
        const text = this.messageInput.value.trim();
        if (!text) return;
        
        // Add client message
        this.addMessage({
            type: 'client',
            text: text,
            timestamp: new Date(),
            avatar: this.clientInfo.avatar || 'https://via.placeholder.com/35x35/007bff/ffffff?text=' + this.clientInfo.name.charAt(0).toUpperCase()
        });
        
        // Clear input
        this.messageInput.value = '';
        
        // Simulate agent typing
        this.simulateAgentTyping();
        
        // Simulate agent response after a delay
        setTimeout(() => {
            this.simulateAgentResponse(text);
        }, 1000 + Math.random() * 2000);
    }

    addMessage(messageData) {
        const message = {
            id: Date.now() + Math.random(),
            ...messageData,
            seen: false,
            editable: messageData.type === 'client'
        };
        
        this.messages.push(message);
        this.renderMessage(message);
        this.scrollToBottom();
    }

    renderMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${message.type}`;
        messageElement.dataset.messageId = message.id;
        
        const timeString = message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageElement.innerHTML = `
            <img src="${message.avatar}" alt="${message.type}" class="message-avatar">
            <div class="message-content">
                <p class="message-text">${this.escapeHtml(message.text)}</p>
                <div class="message-time">${timeString}</div>
                ${message.type === 'client' ? `
                    <div class="message-actions" title="Edit message">
                        <i class="fas fa-edit"></i>
                    </div>
                ` : ''}
                ${message.seen ? '<div class="message-seen">Seen</div>' : ''}
            </div>
        `;
        
        this.chatMessages.appendChild(messageElement);
        
        // Add animation
        messageElement.classList.add('slide-up');
    }

    handleMessageAction(event) {
        const messageElement = event.target.closest('.message');
        const messageId = parseInt(messageElement.dataset.messageId);
        const message = this.messages.find(m => m.id === messageId);
        
        if (!message || !message.editable) return;
        
        // Create edit input
        const messageText = messageElement.querySelector('.message-text');
        const originalText = messageText.textContent;
        
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.className = 'form-control form-control-sm';
        editInput.value = originalText;
        
        messageText.replaceWith(editInput);
        editInput.focus();
        editInput.select();
        
        // Handle edit submission
        const handleEdit = () => {
            const newText = editInput.value.trim();
            if (newText && newText !== originalText) {
                message.text = newText;
                messageText.textContent = newText;
                this.showNotification('Message updated successfully.', 'success');
            }
            editInput.replaceWith(messageText);
        };
        
        editInput.addEventListener('blur', handleEdit);
        editInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleEdit();
            }
        });
    }

    handleFileAttachment(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            this.showNotification('File size must be less than 5MB.', 'error');
            return;
        }
        
        // Create file attachment message
        const fileMessage = {
            type: 'client',
            text: `📎 ${file.name}`,
            timestamp: new Date(),
            avatar: this.clientInfo.avatar || 'https://via.placeholder.com/35x35/007bff/ffffff?text=' + this.clientInfo.name.charAt(0).toUpperCase(),
            attachment: {
                name: file.name,
                size: this.formatFileSize(file.size),
                type: file.type
            }
        };
        
        this.addMessage(fileMessage);
        
        // Clear file input
        event.target.value = '';
        
        // Show success message
        this.showNotification('File attached successfully.', 'success');
    }

    simulateAgentTyping() {
        if (this.isTyping) return;
        
        this.isTyping = true;
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'message agent typing-indicator';
        typingIndicator.innerHTML = `
            <img src="${this.currentAgent.avatar}" alt="agent" class="message-avatar">
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        
        this.chatMessages.appendChild(typingIndicator);
        this.scrollToBottom();
    }

    simulateAgentResponse(clientMessage) {
        // Remove typing indicator
        const typingIndicator = this.chatMessages.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        
        this.isTyping = false;
        
        // Generate response based on client message
        const response = this.generateAgentResponse(clientMessage);
        
        // Add agent response
        this.addMessage({
            type: 'agent',
            text: response,
            timestamp: new Date(),
            avatar: this.currentAgent.avatar
        });
        
        // Mark previous client message as seen
        const lastClientMessage = this.messages.filter(m => m.type === 'client').pop();
        if (lastClientMessage) {
            lastClientMessage.seen = true;
            const messageElement = this.chatMessages.querySelector(`[data-message-id="${lastClientMessage.id}"]`);
            if (messageElement) {
                const seenIndicator = messageElement.querySelector('.message-seen');
                if (!seenIndicator) {
                    const seenDiv = document.createElement('div');
                    seenDiv.className = 'message-seen';
                    seenDiv.textContent = 'Seen';
                    messageElement.querySelector('.message-content').appendChild(seenDiv);
                }
            }
        }
    }

    generateAgentResponse(clientMessage) {
        const responses = {
            greeting: [
                "Thank you for reaching out! I'm here to help you with any questions or concerns you might have.",
                "Hello! I appreciate you contacting us. How can I assist you today?",
                "Hi there! Thanks for getting in touch. What can I help you with?"
            ],
            technical: [
                "I understand you're having a technical issue. Let me help you troubleshoot this step by step.",
                "That sounds like a technical problem. I'll guide you through the solution.",
                "I can help you resolve this technical issue. Let's work through it together."
            ],
            billing: [
                "I can help you with your billing questions. Let me check your account details.",
                "I understand you have billing concerns. I'll look into this for you right away.",
                "I'm here to help with your billing inquiry. Let me get the information you need."
            ],
            general: [
                "I'd be happy to help you with that. Let me provide you with the information you need.",
                "That's a great question! Let me give you a detailed answer.",
                "I can definitely help you with that. Here's what you need to know."
            ]
        };
        
        const lowerMessage = clientMessage.toLowerCase();
        
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return this.getRandomResponse(responses.greeting);
        } else if (lowerMessage.includes('error') || lowerMessage.includes('problem') || lowerMessage.includes('issue') || lowerMessage.includes('bug')) {
            return this.getRandomResponse(responses.technical);
        } else if (lowerMessage.includes('bill') || lowerMessage.includes('payment') || lowerMessage.includes('charge') || lowerMessage.includes('cost')) {
            return this.getRandomResponse(responses.billing);
        } else {
            return this.getRandomResponse(responses.general);
        }
    }

    getRandomResponse(responses) {
        return responses[Math.floor(Math.random() * responses.length)];
    }

    endChat() {
        if (confirm('Are you sure you want to end this chat session?')) {
            // Add end chat message
            this.addMessage({
                type: 'agent',
                text: 'Thank you for chatting with us! If you have any more questions, feel free to start a new chat. Have a great day!',
                timestamp: new Date(),
                avatar: this.currentAgent.avatar
            });
            
            // Disable chat input
            this.messageInput.disabled = true;
            this.sendButton.disabled = true;
            this.attachButton.disabled = true;
            
            // Show restart option after a delay
            setTimeout(() => {
                this.showRestartOption();
            }, 3000);
        }
    }

    showRestartOption() {
        const restartDiv = document.createElement('div');
        restartDiv.className = 'text-center mt-3';
        restartDiv.innerHTML = `
            <button class="btn btn-primary" onclick="helpCenter.restartChat()">
                <i class="fas fa-redo me-2"></i>Start New Chat
            </button>
        `;
        this.chatMessages.appendChild(restartDiv);
    }

    restartChat() {
        // Reset all data
        this.currentAgent = null;
        this.clientInfo = null;
        this.messages = [];
        
        // Clear chat messages
        this.chatMessages.innerHTML = '';
        
        // Reset form
        this.chatForm.reset();
        
        // Show agent selection
        this.chatInterface.style.display = 'none';
        this.agentSelection.style.display = 'block';
        
        // Re-enable inputs
        this.messageInput.disabled = false;
        this.sendButton.disabled = false;
        this.attachButton.disabled = false;
    }

    handleSidebarCardClick(event) {
        const card = event.currentTarget;
        const agentId = card.dataset.agent || card.dataset.dept;
        
        // Highlight selected card
        document.querySelectorAll('.dept-head-card, .support-card, .care-agent').forEach(c => {
            c.classList.remove('active');
        });
        card.classList.add('active');
        
        // You can add additional functionality here, such as filtering chat agents
        // or showing department-specific information
    }

    updateAgentStatuses() {
        // Simulate real-time status updates
        const statuses = ['active', 'available', 'busy', 'offline'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        // Update status badges (this would normally come from a server)
        document.querySelectorAll('.status-badge').forEach(badge => {
            if (Math.random() > 0.8) { // 20% chance to change status
                badge.className = `status-badge ${randomStatus}`;
                badge.textContent = randomStatus.charAt(0).toUpperCase() + randomStatus.slice(1);
            }
        });
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Initialize Help Center when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.helpCenter = new HelpCenter();
}); 