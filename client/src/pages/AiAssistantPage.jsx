import React, { useState, useEffect, useRef } from 'react';
import { SimpleMarkdown } from '../components/common/SimpleMarkdown';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import {
  Bot,
  Send,
  AlertTriangle,
  Plus,
  Trash2,
  Sparkles,
  User,
  Copy,
  Check,
  PhoneCall,
  History,
  X,
  Cpu,
} from 'lucide-react';

export const AiAssistantPage = () => {
  const { language, t } = useLanguage();
  const location = useLocation();

  const [conversations, setConversations] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [emergencyAlert, setEmergencyAlert] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [engineInfo, setEngineInfo] = useState({
    activeEngine: 'Clinical Knowledge Engine (Embedded)',
    modelConfigured: false,
  });

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Suggested Prompts matching common real-life family scenarios
  const quickPrompts = [
    {
      bn: 'মাথাব্যথা ৩ দিন ধরে চলছে, এর সম্ভাব্য কারণ কী হতে পারে?',
      en: 'I have had a headache for three days. What could be the reason?',
    },
    {
      bn: 'আমার মায়ের ডায়াবেটিস আছে। আমাদের কী কী সতর্কতা নেওয়া উচিত?',
      en: 'My mother has diabetes. What precautions should we take?',
    },
    {
      bn: 'আজ সকালে ওষুধ খেতে ভুলে গেছি। এখন আমার কী করা উচিত?',
      en: 'I forgot to take my medicine this morning. What should I do?',
    },
    {
      bn: 'এক সপ্তাহ ধরে কাশি এবং সাথে মৃদু জ্বর আছে। কী করণীয়?',
      en: "I've been coughing for a week, and I have a mild fever.",
    },
    {
      bn: 'গতকাল থেকে আমার পেটে ব্যথা হচ্ছে।',
      en: 'I have been experiencing stomach pain since yesterday.',
    },
    {
      bn: 'আমার বাবার উচ্চ রক্তচাপ আছে। কী কী সতর্কতা নেওয়া উচিত?',
      en: 'My father has high blood pressure. What lifestyle changes might help?',
    },
    {
      bn: 'বসা থেকে দাঁড়ালেই মাথা ঘোরে বা চোখে অন্ধকার লাগে।',
      en: 'I feel dizzy whenever I stand up.',
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Fetch health check to determine engine info
  useEffect(() => {
    const fetchEngineInfo = async () => {
      try {
        const res = await api.getHealth();
        if (res && res.aiService) {
          setEngineInfo({
            activeEngine: res.aiService.activeEngine,
            modelConfigured: res.aiService.modelConfigured,
          });
        }
      } catch (e) {}
    };
    fetchEngineInfo();
  }, []);

  // Load conversation list
  const loadConversations = async () => {
    try {
      const res = await api.ai.getConversations();
      if (res.success) {
        setConversations(res.conversations || []);
      }
    } catch (err) {
      console.warn('Failed to load conversations:', err.message);
    }
  };

  useEffect(() => {
    loadConversations();
  }, []);

  // Handle initial query from dashboard if passed
  useEffect(() => {
    if (location.state?.initialQuery) {
      handleSendMessage(location.state.initialQuery);
    }
  }, [location.state]);

  const selectConversation = async (id) => {
    try {
      setLoading(true);
      setCurrentConversationId(id);
      setMobileDrawerOpen(false);
      const res = await api.ai.getConversation(id);
      if (res.success && res.conversation) {
        setMessages(res.conversation.messages || []);
      }
    } catch (err) {
      console.warn('Failed to load conversation details:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStartNewChat = () => {
    setCurrentConversationId(null);
    setMessages([]);
    setEmergencyAlert(false);
    setMobileDrawerOpen(false);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const handleDeleteConversation = async (e, id) => {
    e.stopPropagation();
    try {
      await api.ai.deleteConversation(id);
      setConversations((prev) => prev.filter((c) => c._id !== id));
      if (currentConversationId === id) {
        handleStartNewChat();
      }
    } catch (err) {
      console.error('Failed to delete conversation:', err);
    }
  };

  const handleCopyMessage = (text, index) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2500);
    }
  };

  const handleSendMessage = async (textToSend = null) => {
    const text = textToSend !== null ? textToSend : inputMessage;
    if (!text || text.trim() === '') return;

    const trimmed = text.trim();

    const userMsg = {
      sender: 'user',
      content: trimmed,
      timestamp: new Date(),
    };

    // Build context history of previous turns
    const contextHistory = messages.map((m) => ({
      sender: m.sender,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      const res = await api.ai.sendMessage(
        trimmed,
        currentConversationId,
        language,
        contextHistory
      );

      if (res.success) {
        setCurrentConversationId(res.conversationId);
        if (res.isEmergencyWarning) {
          setEmergencyAlert(true);
        } else {
          setEmergencyAlert(false);
        }

        const aiMsg = {
          sender: 'assistant',
          content: res.reply,
          timestamp: new Date(),
          source: res.source,
          isEmergencyWarning: res.isEmergencyWarning,
          disclaimerIncluded: res.disclaimerIncluded,
        };

        setMessages((prev) => [...prev, aiMsg]);
        loadConversations();
      }
    } catch (err) {
      const errorMsg = {
        sender: 'assistant',
        content:
          language === 'bn'
            ? `দুঃখিত, সংযোগে সমস্যা হয়েছে: ${err.message || 'অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।'}`
            : `Connection error: ${err.message || 'Please check your connection and try again.'}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  // Keyboard handler: Enter to send, Shift + Enter for newline
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!loading && inputMessage.trim()) {
        handleSendMessage();
      }
    }
  };

  return (
    <div className="h-[calc(100vh-6.5rem)] flex flex-col md:flex-row gap-4">
      {/* Mobile Drawer Backdrop */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-40 md:hidden backdrop-blur-xs"
          onClick={() => setMobileDrawerOpen(false)}
        />
      )}

      {/* Left Sidebar: Conversations History */}
      <div
        className={`fixed md:static inset-y-0 left-0 z-50 w-72 md:w-64 bg-white md:rounded-2xl border-r md:border border-slate-200/90 shadow-lg md:shadow-2xs p-3.5 flex flex-col transition-transform duration-200 ease-in-out ${
          mobileDrawerOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 md:hidden">
          <span className="text-xs font-bold text-slate-700">
            {language === 'bn' ? 'পূর্ববর্তী কথোপকথন' : 'Previous Chats'}
          </span>
          <button
            onClick={() => setMobileDrawerOpen(false)}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={handleStartNewChat}
          className="w-full py-2.5 px-3 rounded-xl bg-primary-800 text-white font-bold text-xs hover:bg-primary-900 flex items-center justify-center gap-2 shadow-xs transition-colors mb-3"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'bn' ? 'নতুন পরামর্শ শুরু করুন' : 'New Health Chat'}</span>
        </button>

        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
          {language === 'bn' ? 'পূর্ববর্তী তালিকা' : 'Consultation History'}
        </span>

        <div className="flex-1 overflow-y-auto space-y-1.5 mt-1 pr-1">
          {conversations.length === 0 ? (
            <p className="text-xs text-slate-400 px-2 py-6 text-center leading-relaxed">
              {language === 'bn'
                ? 'কোনো পূর্ববর্তী চ্যাট নেই। নতুন প্রশ্ন করে শুরু করুন।'
                : 'No previous consultations yet. Ask a question to begin.'}
            </p>
          ) : (
            conversations.map((c) => (
              <div
                key={c._id}
                onClick={() => selectConversation(c._id)}
                className={`p-2.5 rounded-xl cursor-pointer text-xs flex items-center justify-between group transition-all ${
                  currentConversationId === c._id
                    ? 'bg-primary-50 text-primary-900 font-bold border border-primary-200 shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="truncate flex-1">{c.title || 'Health Chat'}</span>
                <button
                  onClick={(e) => handleDeleteConversation(e, c._id)}
                  title="Delete conversation"
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 rounded transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl border border-slate-200/90 shadow-card overflow-hidden">
        {/* Chat Header */}
        <div className="px-4 sm:px-6 py-3 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="md:hidden p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              title="View History"
            >
              <History className="w-4 h-4" />
            </button>

            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-800 to-cyanAccent-600 text-white flex items-center justify-center font-bold shadow-2xs">
              <Bot className="w-5 h-5 text-white" />
            </div>

            <div>
              <h2 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>ShusthoShathi AI Assistant</span>
                <span className="px-1.5 py-0.5 rounded text-[0.75rem] bg-emerald-100 text-emerald-800 font-semibold">
                  Online
                </span>
              </h2>
              <div className="flex items-center gap-2 text-[0.75rem] text-slate-500">
                <span className="flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-primary-600" />
                  {engineInfo.modelConfigured
                    ? 'Open model (Qwen3 / gpt-oss) + safety engine'
                    : 'Clinical Knowledge Engine (Embedded)'}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={handleStartNewChat}
            className="md:hidden p-2 rounded-xl bg-primary-50 text-primary-800 font-bold text-xs"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Emergency Alert Banner (Triggered when emergency symptoms detected) */}
        {emergencyAlert && (
          <div className="bg-red-600 text-white px-4 py-2.5 flex items-center justify-between text-xs font-bold animate-pulse shadow-sm">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-white" />
              <span>
                {language === 'bn'
                  ? 'জরুরি লাল বিপদ সংকেত! কালক্ষেপণ না করে দ্রুত হাসপাতালে যোগাযোগ করুন।'
                  : 'Emergency symptoms detected! Immediately contact emergency services.'}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="tel:999"
                className="px-2.5 py-1 rounded-lg bg-white text-red-700 font-black text-xs hover:bg-red-50"
              >
                999 কল
              </a>
              <a
                href="tel:16263"
                className="px-2.5 py-1 rounded-lg bg-red-800 text-white font-bold text-xs border border-red-400 hover:bg-red-900"
              >
                16263
              </a>
            </div>
          </div>
        )}

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto space-y-5 py-6">
              <div className="w-14 h-14 rounded-2xl bg-primary-50 border border-primary-200 text-primary-800 flex items-center justify-center shadow-xs">
                <Bot className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900">
                  {language === 'bn'
                    ? 'আপনার পরিবারের স্বাস্থ্য বিষয়ক কী জানতে চান?'
                    : 'How can I assist your family today?'}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
                  {language === 'bn'
                    ? 'আপনার বা পরিবারের যেকোনো সাধারণ শারীরিক সমস্যা, ওষুধের নিয়মাবলী বা সুস্থতার উপায় লিখুন। এআই পরিস্থিতি অনুযায়ী তথ্য ও পরামর্শ প্রদান করবে।'
                    : 'Describe your personal health situation or family care questions. The assistant provides situation-aware information and practical safe guidance.'}
                </p>
              </div>

              {/* Quick Prompts */}
              <div className="w-full space-y-2 pt-1 text-left">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block text-center">
                  {language === 'bn' ? 'উদাহরণ ও প্রয়োজনীয় প্রশ্নসমূহ' : 'Common Consultation Examples'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {quickPrompts.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSendMessage(language === 'bn' ? p.bn : p.en)}
                      className="p-3 rounded-xl border border-slate-200 hover:border-primary-300 bg-slate-50/70 hover:bg-primary-50/60 text-xs text-slate-700 transition-all flex items-center justify-between text-left group"
                    >
                      <span className="line-clamp-2 leading-relaxed">
                        {language === 'bn' ? p.bn : p.en}
                      </span>
                      <Sparkles className="w-3.5 h-3.5 text-cyanAccent-600 shrink-0 opacity-70 group-hover:opacity-100 ml-2" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 rounded-xl bg-primary-100 text-primary-800 flex items-center justify-center shrink-0 text-xs font-bold mt-1 shadow-2xs">
                    <Bot className="w-4 h-4 text-primary-700" />
                  </div>
                )}

                <div
                  className={`max-w-[88%] sm:max-w-[78%] rounded-2xl p-4 text-sm leading-relaxed space-y-2.5 relative group ${
                    msg.sender === 'user'
                      ? 'bg-primary-800 text-white rounded-tr-xs shadow-2xs'
                      : msg.isEmergencyWarning
                      ? 'bg-red-50 text-red-950 border border-red-200 rounded-tl-xs shadow-2xs'
                      : 'bg-slate-50 text-slate-800 border border-slate-200/90 rounded-tl-xs shadow-2xs'
                  }`}
                >
                  <div className="prose-xs">{msg.sender === 'user' ? <span className="whitespace-pre-line">{msg.content}</span> : <SimpleMarkdown text={msg.content} />}</div>

                  <div className="flex items-center justify-between pt-1 border-t border-black/5 text-[0.75rem]">
                    <span
                      className={
                        msg.sender === 'user' ? 'text-primary-200' : 'text-slate-400'
                      }
                    >
                      {new Date(msg.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>

                    {msg.sender === 'assistant' && (
                      <div className="flex items-center gap-2">
                        {msg.source && (
                          <span className="text-[0.75rem] px-1.5 py-0.2 rounded font-mono bg-slate-200/60 text-slate-600">
                            {msg.source === 'open-model' ? 'Open AI model' : msg.source === 'emergency-triage' ? 'Emergency triage' : 'Clinical Engine'}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(msg.content, index)}
                          className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1"
                          title="Copy response"
                        >
                          {copiedIndex === index ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-[0.75rem] text-emerald-700 font-bold">
                                {t('copied')}
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span className="text-[0.75rem]">{t('copy')}</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 text-xs font-bold mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))
          )}

          {loading && (
            <div className="flex gap-3 justify-start items-center">
              <div className="w-8 h-8 rounded-xl bg-primary-100 text-primary-800 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-primary-700 animate-pulse" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-slate-100 text-xs text-slate-500 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-bounce" />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-bounce"
                  style={{ animationDelay: '0.2s' }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-bounce"
                  style={{ animationDelay: '0.4s' }}
                />
                <span className="text-xs text-slate-400 ml-1">
                  {language === 'bn' ? 'এআই উত্তর প্রস্তুত করছে...' : 'Formulating safe health guidance...'}
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-slate-100 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-end gap-2"
          >
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                rows={2}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  language === 'bn'
                    ? 'আপনার স্বাস্থ্য সম্পর্কিত প্রশ্ন বা শারীরিক পরিস্থিতি লিখুন... (পাঠাতে Enter চাপুন)'
                    : 'Type your health inquiry or personal situation... (Press Enter to send, Shift+Enter for new line)'
                }
                disabled={loading}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-700 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !inputMessage.trim()}
              className="px-4 py-3 rounded-xl bg-primary-800 text-white font-bold text-xs hover:bg-primary-900 disabled:opacity-40 flex items-center gap-1.5 transition-colors shadow-2xs shrink-0 mb-1"
            >
              <span>{t('submit')}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="pt-2 text-center">
            <span className="text-[0.75rem] text-slate-400">
              {language === 'bn'
                ? 'আইনগত তথ্য: শুস্থসাথী এআই কোনো প্রেসক্রিপশন বা রোগ নির্ণয় দেয় না। জরুরি অবস্থায় ১৬২৬৩ বা ৯৯৯ কল করুন।'
                : 'Notice: ShusthoShathi AI provides general health guidance only. Never replaces qualified medical diagnosis.'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
