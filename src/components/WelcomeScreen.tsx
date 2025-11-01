import { Send } from 'lucide-react';

interface WelcomeScreenProps {
  input: string;
  setInput: (value: string) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  isLoading: boolean;
}

export const WelcomeScreen = ({ 
  input, 
  setInput, 
  handleSubmit, 
  isLoading 
}: WelcomeScreenProps) => (
  <div className="flex items-center justify-center flex-1 px-6">
    <div className="w-full max-w-4xl mx-auto text-center">
      <h1 className="mb-6 text-7xl font-bold text-white uppercase tracking-tight">
        <span className="text-gray-400">xe</span>dor
      </h1>
      <p className="w-2/3 mx-auto mb-8 text-xl text-gray-400 leading-relaxed">
        You can ask me about anything, I might or might not have a good
        answer, but you can still ask.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="relative max-w-2xl mx-auto">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSubmit(e)
              }
            }}
            placeholder="Type something clever (or don't, we won't judge)..."
            className="w-full py-4 pl-5 pr-14 overflow-hidden text-base text-white placeholder-gray-400 border rounded-xl resize-none border-black/20 bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-black/50 focus:border-transparent shadow-xl"
            rows={1}
            style={{ minHeight: '100px' }}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute p-2.5 text-black transition-colors -translate-y-1/2 right-3 top-1/2 hover:text-gray-700 disabled:text-gray-500 focus:outline-none"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  </div>
); 