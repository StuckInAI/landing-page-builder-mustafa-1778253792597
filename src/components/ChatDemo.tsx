import { useState, useRef, useEffect } from 'react';
import { Send, Trash2, Bot, User } from 'lucide-react';
import { useChat } from '@/hooks/useChat';
import styles from './ChatDemo.module.css';

export default function ChatDemo() {
  const { messages, isLoading, sendMessage, clearMessages } = useChat();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (input.trim()) {
      sendMessage(input);
      setInput('');
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim()) {
        sendMessage(input);
        setInput('');
      }
    }
  }

  return (
    <section id="demo" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Live Demo</span>
          <h2 className={styles.title}>Chat with RedAI</h2>
          <p className={styles.subtitle}>
            Experience the power of Mistral AI firsthand. Ask anything — it's completely free.
          </p>
        </div>

        <div className={styles.chatWindow}>
          <div className={styles.chatHeader}>
            <div className={styles.chatHeaderLeft}>
              <div className={styles.statusDot} />
              <span className={styles.modelLabel}>Mistral-7B Instruct</span>
            </div>
            <button className={styles.clearBtn} onClick={clearMessages} title="Clear chat">
              <Trash2 size={15} />
              <span>Clear</span>
            </button>
          </div>

          <div className={styles.messages}>
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`${styles.msgRow} ${msg.role === 'user' ? styles.userRow : styles.aiRow}`}
              >
                <div className={`${styles.avatar} ${msg.role === 'user' ? styles.userAvatar : styles.aiAvatar}`}>
                  {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div className={`${styles.bubble} ${msg.role === 'user' ? styles.userBubble : styles.aiBubble}`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className={`${styles.msgRow} ${styles.aiRow}`}>
                <div className={`${styles.avatar} ${styles.aiAvatar}`}>
                  <Bot size={14} />
                </div>
                <div className={`${styles.bubble} ${styles.aiBubble} ${styles.loadingBubble}`}>
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <form className={styles.inputArea} onSubmit={handleSubmit}>
            <textarea
              className={styles.input}
              value={input}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything… (Enter to send, Shift+Enter for newline)"
              rows={1}
              disabled={isLoading}
            />
            <button
              type="submit"
              className={styles.sendBtn}
              disabled={isLoading || !input.trim()}
            >
              <Send size={18} />
            </button>
          </form>
        </div>

        <p className={styles.note}>
          Powered by Mistral-7B via Hugging Face Inference API. Free tier — model may take a moment to warm up.
        </p>
      </div>
    </section>
  );
}
