import React, { useState, useRef, useEffect } from "react";

interface MentionUser {
  id: string;
  name: string;
  email: string;
}

interface NotesWithMentionsProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
}

const NotesWithMentions: React.FC<NotesWithMentionsProps> = ({
  value,
  onChange,
  placeholder = "Add a note...",
  rows = 3,
  className = "", // This prop is now respected and merged
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<MentionUser[]>([]);
  const [mentionStart, setMentionStart] = useState(-1);
  const [selectedSuggestion, setSelectedSuggestion] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const suggestionRef = useRef<HTMLDivElement>(null);

  // Updated mock users for mentions
  const mentionUsers: MentionUser[] = [
    { id: "1", name: "Arjit Verma", email: "arjit@company.com" },
    { id: "2", name: "Sarah Johnson", email: "sarah@company.com" },
    { id: "3", name: "Mike Wilson", email: "mike@company.com" },
    { id: "4", name: "Emily Davis", email: "emily@company.com" },
  ];

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    const cursorPos = e.target.selectionStart;

    onChange(text);

    // Check for @ mention
    const textBeforeCursor = text.substring(0, cursorPos);
    const mentionMatch = textBeforeCursor.match(/@(\w*)$/);

    if (mentionMatch) {
      const query = mentionMatch[1].toLowerCase();
      const filteredUsers = mentionUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query)
      );

      setSuggestions(filteredUsers);
      setMentionStart(cursorPos - mentionMatch[0].length);
      setShowSuggestions(true);
      setSelectedSuggestion(0);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!showSuggestions) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedSuggestion((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedSuggestion((prev) =>
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      case "Enter":
      case "Tab":
        e.preventDefault();
        if (suggestions[selectedSuggestion]) {
          insertMention(suggestions[selectedSuggestion]);
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        break;
    }
  };

  const insertMention = (user: MentionUser) => {
    if (!textareaRef.current) return;

    const text = value;
    const beforeMention = text.substring(0, mentionStart);
    const afterMention = text.substring(textareaRef.current.selectionStart);
    
    // Use the user's name (which might contain spaces)
    const mentionText = `@${user.name}`; 

    const newText = beforeMention + mentionText + " " + afterMention;
    onChange(newText);

    setShowSuggestions(false);

    // Focus back to textarea and position cursor after mention
    setTimeout(() => {
      if (textareaRef.current) {
        const newCursorPos = beforeMention.length + mentionText.length + 1;
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(newCursorPos, newCursorPos);
      }
    }, 0);
  };

  const handleSuggestionClick = (user: MentionUser) => {
    insertMention(user);
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionRef.current &&
        !suggestionRef.current.contains(event.target as Node) &&
        textareaRef.current &&
        !textareaRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Removed the renderTextWithMentions function and the preview div,
  // as they were redundant with the textarea itself.

  return (
    <div className="relative">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleTextChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={rows}
        className={`w-full px-3 py-2.5 rounded-lg 
                   bg-gray-700 text-gray-300
                   border border-gray-600 
                   placeholder:text-gray-500
                   focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 
                   ${className}`} // Merges default styles with passed-in className
      />

      {showSuggestions && suggestions.length > 0 && (
        <div
          ref={suggestionRef}
          className="absolute z-10 w-full mt-1 bg-gray-800 border border-gray-700 rounded-md shadow-2xl max-h-48 overflow-y-auto"
        >
          {suggestions.map((user, index) => (
            <div
              key={user.id}
              onClick={() => handleSuggestionClick(user)}
              className={`px-3 py-2 cursor-pointer ${
                index === selectedSuggestion
                  ? "bg-teal-600 text-white" // Active state
                  : "hover:bg-gray-700 text-gray-300" // Hover state
              }`}
            >
              <div className="font-medium">{user.name}</div>
              <div
                className={`text-xs ${
                  index === selectedSuggestion
                    ? "text-teal-100"
                    : "text-gray-400"
                }`}
              >
                {user.email}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotesWithMentions;