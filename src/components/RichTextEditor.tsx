import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin, { Toolbar } from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import '@draft-js-plugins/static-toolbar/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar: StaticToolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());
  
  const handleChange = (state: EditorState) => {
    setEditorState(state);
    const contentState = editorState.getCurrentContent();
    console.log('Content:', JSON.stringify(convertToRaw(contentState)));
  };

  return (
    <div className="border border-gray-300 rounded p-4">
      <StaticToolbar />
      <Editor 
        editorState={editorState} 
        onChange={handleChange} 
        plugins={[toolbarPlugin]} 
        production-ready="Start typing..."
        ariaLabel="Rich text editor"
      />
    </div>
  );
};

export default RichTextEditor;