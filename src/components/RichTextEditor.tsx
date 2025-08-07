import React, { useState } from 'react';
import JoditEditor from 'jodit-react';
import 'jodit/build/jodit.min.css';

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, placeholder }) => {
  const [editorValue, setEditorValue] = useState(value);

  return (
    <div aria-label="Rich Text Editor">
      <JoditEditor
        value={editorValue}
        config={{
          readonly: false,
          placeholder: placeholder || 'Start typing...'
        }}
        onBlur={newContent => {
          setEditorValue(newContent);
          onChange(newContent);
        }}
      />
    </div>
  );
};

export default RichTextEditor;
