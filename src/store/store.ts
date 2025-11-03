import { Store } from '@tanstack/store'
import type { Message } from '../utils/ai'

// Types
export interface Prompt {
  id: string
  name: string
  content: string
  is_active: boolean
  created_at: number
}

export interface Conversation {
  id: string
  title: string
  messages: Message[]
}

export interface State {
  prompts: Prompt[]
  conversations: Conversation[]
  currentConversationId: string | null
  isLoading: boolean
  isBannerVisible: boolean
  theme: 'dark' | 'light' | 'blue'
  language: string
}

// Load from localStorage
const loadFromLocalStorage = (): Partial<State> => {
  try {
    const saved = localStorage.getItem('xedor-state')
    if (saved) {
      return JSON.parse(saved)
    }
  } catch (error) {
    console.error('Failed to load from localStorage:', error)
  }
  return {}
}

const initialState: State = {
  prompts: [],
  conversations: [],
  currentConversationId: null,
  isLoading: false,
  isBannerVisible: true,
  theme: 'dark',
  language: 'en',
  ...loadFromLocalStorage()
}

export const store = new Store<State>(initialState)

// Save to localStorage on state change
store.subscribe(() => {
  try {
    const state = store.state
    const toSave = {
      prompts: state.prompts,
      conversations: state.conversations,
      currentConversationId: state.currentConversationId,
      isBannerVisible: state.isBannerVisible,
      theme: state.theme,
      language: state.language
    }
    localStorage.setItem('xedor-state', JSON.stringify(toSave))
  } catch (error) {
    console.error('Failed to save to localStorage:', error)
  }
})

export const actions = {
  // Prompt actions
  createPrompt: (name: string, content: string) => {
    const id = Date.now().toString()
    store.setState(state => {
      const updatedPrompts = state.prompts.map(p => ({ ...p, is_active: false }))
      return {
        ...state,
        prompts: [
          ...updatedPrompts,
          {
            id,
            name,
            content,
            is_active: true,
            created_at: Date.now()
          }
        ]
      }
    })
  },

  deletePrompt: (id: string) => {
    store.setState(state => ({
      ...state,
      prompts: state.prompts.filter(p => p.id !== id)
    }))
  },

  setPromptActive: (id: string, shouldActivate: boolean) => {
    store.setState(state => {
      if (shouldActivate) {
        return {
          ...state,
          prompts: state.prompts.map(p => ({
            ...p,
            is_active: p.id === id ? true : false
          }))
        };
      } else {
        return {
          ...state,
          prompts: state.prompts.map(p => ({
            ...p,
            is_active: p.id === id ? false : p.is_active
          }))
        };
      }
    });
  },

  // Chat actions
  setConversations: (conversations: Conversation[]) => {
    store.setState(state => ({ ...state, conversations }))
  },

  setCurrentConversationId: (id: string | null) => {
    store.setState(state => ({ ...state, currentConversationId: id }))
  },

  addConversation: (conversation: Conversation) => {
    store.setState(state => ({
      ...state,
      conversations: [...state.conversations, conversation],
      currentConversationId: conversation.id
    }))
  },

  updateConversationId: (oldId: string, newId: string) => {
    store.setState(state => ({
      ...state,
      conversations: state.conversations.map(conv =>
        conv.id === oldId ? { ...conv, id: newId } : conv
      ),
      currentConversationId: state.currentConversationId === oldId ? newId : state.currentConversationId
    }))
  },

  updateConversationTitle: (id: string, title: string) => {
    store.setState(state => ({
      ...state,
      conversations: state.conversations.map(conv =>
        conv.id === id ? { ...conv, title } : conv
      )
    }))
  },

  deleteConversation: (id: string) => {
    store.setState(state => ({
      ...state,
      conversations: state.conversations.filter(conv => conv.id !== id),
      currentConversationId: state.currentConversationId === id ? null : state.currentConversationId
    }))
  },

  addMessage: (conversationId: string, message: Message) => {
    store.setState(state => ({
      ...state,
      conversations: state.conversations.map(conv =>
        conv.id === conversationId
          ? { ...conv, messages: [...conv.messages, message] }
          : conv
      )
    }))
  },

  setLoading: (isLoading: boolean) => {
    store.setState(state => ({ ...state, isLoading }))
  },

  setBannerVisible: (isBannerVisible: boolean) => {
    store.setState(state => ({ ...state, isBannerVisible }))
  },

  setTheme: (theme: 'dark' | 'light' | 'blue') => {
    store.setState(state => ({ ...state, theme }))
  },

  setLanguage: (language: string) => {
    store.setState(state => ({ ...state, language }))
  },

  clearAllData: () => {
    localStorage.removeItem('xedor-state')
    store.setState({
      prompts: [],
      conversations: [],
      currentConversationId: null,
      isLoading: false,
      isBannerVisible: true,
      theme: 'dark',
      language: 'en'
    })
  }
}

// Selectors
export const selectors = {
  getActivePrompt: (state: State) => state.prompts.find(p => p.is_active),
  getCurrentConversation: (state: State) =>
    state.conversations.find(c => c.id === state.currentConversationId),
  getPrompts: (state: State) => state.prompts,
  getConversations: (state: State) => state.conversations,
  getCurrentConversationId: (state: State) => state.currentConversationId,
  getIsLoading: (state: State) => state.isLoading,
  getIsBannerVisible: (state: State) => state.isBannerVisible,
  getTheme: (state: State) => state.theme,
  getLanguage: (state: State) => state.language
} 