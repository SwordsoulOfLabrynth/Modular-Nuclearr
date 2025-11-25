// This service will handle more complex chatbot logic and API calls
// For now, it's a simple implementation that can be expanded

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const COMMON_QUESTIONS = [
  'What is the current reactor status?',
  'Show temperature readings',
  'Generate energy report',
  'Emergency shutdown procedure'
];

const EMERGENCY_KEYWORDS = [
  'emergency',
  'shut down',
  'meltdown',
  'leak',
  'radiation',
  'critical'
];

export const analyzeMessage = (message: string): { intent: string; priority: 'normal' | 'high' | 'critical' } => {
  const lowerMessage = message.toLowerCase();
  
  if (EMERGENCY_KEYWORDS.some(keyword => lowerMessage.includes(keyword))) {
    return { intent: 'emergency', priority: 'critical' };
  }
  
  if (lowerMessage.includes('status') || lowerMessage.includes('how is')) {
    return { intent: 'status', priority: 'normal' };
  }
  
  if (lowerMessage.includes('temperature') || lowerMessage.includes('temp')) {
    return { intent: 'temperature', priority: 'normal' };
  }
  
  return { intent: 'general', priority: 'normal' };
};

export const generateResponse = (message: string): string => {
  const { intent } = analyzeMessage(message);
  
  switch (intent) {
    case 'emergency':
      return '🚨 EMERGENCY PROTOCOL INITIATED. Please confirm you want to proceed with emergency shutdown. Type "CONFIRM SHUTDOWN" to continue.';
    case 'status':
      return 'Reactor status: NORMAL\nPower Output: 95%\nAll systems operational.';
    case 'temperature':
      return 'Current temperature readings:\n- Core: 285°C\n- Cooling System: 120°C\n- External: 45°C\nAll within safe parameters.';
    case 'help':
      return 'I can help you with:\n• Reactor status and monitoring\n• Emergency procedures\n• System diagnostics\n• Maintenance schedules\n• Energy output reports\n\nTry asking about specific metrics or type a question.';
    default:
      return 'I understand you want to know about: ' + message + 
             '\n\nFor specific information, try asking about:\n- Reactor status\n- Temperature readings\n- Emergency procedures\n- Or type "help" for more options.';
  }
};

export const getSuggestedQuestions = (): string[] => {
  return COMMON_QUESTIONS;
};
