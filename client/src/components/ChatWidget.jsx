import React, { useState, useRef, useEffect } from 'react';
import './ChatWidget.css';

function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hello! I'm WES, your AI health assistant. I can help verify symptoms and schedule appointments. How can I help you today?", isUser: false }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMessage = inputValue;
        setMessages(prev => [...prev, { text: userMessage, isUser: true }]);
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:3000/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMessage }),
            });

            const data = await response.json();
            // Store doctors in the message object if available
            setMessages(prev => [...prev, {
                text: data.response,
                isUser: false,
                doctors: data.doctors // Array of doctor objects
            }]);
        } catch (error) {
            console.error('Error sending message:', error);
            setMessages(prev => [...prev, { text: "I'm having trouble connecting to the server. Please try again.", isUser: false }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleBook = async (doctor, time) => {
        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:3000/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    doctorId: doctor.id,
                    doctorName: doctor.name,
                    time
                }),
            });
            const data = await response.json();
            setMessages(prev => [...prev, { text: data.message, isUser: false }]);
        } catch (error) {
            setMessages(prev => [...prev, { text: "Failed to book appointment. Please try again.", isUser: false }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="chat-widget">
            {isOpen && (
                <div className="chat-window">
                    <div className="chat-header">
                        <div className="pill-dot"></div>
                        <div>
                            <div className="chat-header-title">WES AI Assistant</div>
                            <div className="chat-header-status">Online</div>
                        </div>
                    </div>
                    <div className="chat-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`message ${msg.isUser ? 'user' : 'bot'}`}>
                                <div>{msg.text}</div>
                                {msg.doctors && msg.doctors.length > 0 && (
                                    <div className="doctor-list">
                                        {msg.doctors.map(doc => (
                                            <div key={doc.id} className="doctor-card">
                                                <div className="doctor-name">{doc.name}</div>
                                                <div className="doctor-availability">
                                                    {doc.availability.map(time => (
                                                        <button
                                                            key={time}
                                                            className="time-slot"
                                                            onClick={() => handleBook(doc, time)}
                                                        >
                                                            {time}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        {isLoading && <div className="message bot">Typing...</div>}
                        <div ref={messagesEndRef} />
                    </div>
                    <form className="chat-input-area" onSubmit={handleSendMessage}>
                        <input
                            type="text"
                            className="chat-input"
                            placeholder="Describe your symptoms..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                        />
                        <button type="submit" className="chat-send">➤</button>
                    </form>
                </div>
            )}
            <button className="chat-toggle" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? '✕' : '💬'}
            </button>
        </div>
    );
}

export default ChatWidget;
