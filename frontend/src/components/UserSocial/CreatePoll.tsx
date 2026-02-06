import { useState } from 'react'
import { Button } from '../ui/button';
import { useHandlePostStore } from '@/store/useHandlePostStore';
import { v4 as uuidv4 } from 'uuid';
import type { Poll } from '@/types/handlePost';
import { pltoast } from '@/lib/pl-toast';

interface CreatePollProps {
  onClose?: () => void;
}

const CreatePoll = ({ onClose }: CreatePollProps) => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState<string[]>(['', '']);
  const { setPoll, Poll } = useHandlePostStore();

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleAddOption = () => {
    if (options.length < 5) {
      setOptions([...options, '']);
    }
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      const newOptions = options.filter((_, idx) => idx !== index);
      setOptions(newOptions);
    }
  };

  const handleAttachPoll = () => {
    // Validate
    if (!question.trim()) {
      pltoast.error('Vui lòng nhập câu hỏi!');
      return;
    }

    const validOptions = options.filter(opt => opt.trim() !== '');
    if (validOptions.length < 2) {
      pltoast.error('Vui lòng nhập ít nhất 2 lựa chọn!');
      return;
    }

    // Create poll object
    const newPoll: Poll = {
      id: uuidv4(),
      question: question.trim(),
      options: validOptions.map((opt) => ({
        id: uuidv4(),
        content: opt.trim(),
        votedBy: [],
      })),
      createdAt: new Date(),
    };

    setPoll(newPoll);
    
    // Reset form
    setQuestion('');
    setOptions(['', '']);
    
    // Close drawer if callback provided
    onClose?.();
  };

  const handleRemovePoll = () => {
    setPoll(null);
  };

  return (
    <div className="p-4 min-h-103 overflow-y-auto flex flex-col gap-3">
      {/* Show existing poll if any */}
      {Poll && (
        <div className="p-3 bg-rose-50 dark:bg-rose-900/20 rounded-md border border-rose-200 dark:border-rose-700">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-rose-600 dark:text-rose-400">
              Created Poll: "{Poll.question}"
            </span>
            <button
              onClick={handleRemovePoll}
              className="text-xs text-rose-500 hover:text-rose-700 font-semibold"
            >
              Delete
            </button>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            {Poll.options.length} lựa chọn
          </div>
        </div>
      )}

      {/* Question */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold text-gray-500 uppercase">
          Question
        </label>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full mt-1 p-3 bg-gray-50 dark:bg-slate-800 rounded-md border border-gray-200 dark:border-gray-700 focus:border-rose-500 focus:outline-none transition-smooth duration-300"
          placeholder="Ask something..."
        />
      </div>

      {/* Options */}
      <div className="flex flex-col gap-1 mb-15">
        <label className="text-xs font-bold text-gray-500 uppercase">
          Options
        </label>
        <div className="flex flex-col gap-2 mt-1">
          {options.map((option, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(idx, e.target.value)}
                className="flex-1 p-3 bg-gray-50 dark:bg-slate-800 rounded-md border border-gray-200 dark:border-gray-700 focus:border-rose-500 focus:outline-none transition-smooth duration-300"
                placeholder={`Option ${idx + 1}`}
              />
              {options.length > 2 && (
                <button
                  onClick={() => handleRemoveOption(idx)}
                  className="p-2 text-gray-400 hover:text-rose-500 transition-colors"
                  title="Xóa option"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
        {/* Add Option Button */}
        {options.length < 5 && (
          <button
            onClick={handleAddOption}
            className="mt-2 text-sm text-rose-500 font-semibold hover:underline"
          >
            + Add Option
          </button>
        )}
      </div>

      <div className="fixed bottom-4 left-0 w-full px-4">
        <Button 
          onClick={handleAttachPoll}
          className="w-full mt-4 bg-rose-500 hover:bg-rose-600 text-white font-semibold"
        >
          Attach Poll
        </Button>
      </div>
    </div>
  )
}

export default CreatePoll