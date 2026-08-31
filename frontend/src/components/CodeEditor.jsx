import React from 'react';
import Editor from '@monaco-editor/react';
// Supported languages: Python, C++, C#

const CodeEditor = ({ code, setCode, language, setLanguage, onMount }) => {

  const handleEditorChange = (value) => {
    setCode(value);
  };

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
  };

  // Map language value sang Monaco language ID
  const getMonacoLanguage = (lang) => {
    if (lang === 'csharp') return 'csharp';
    return lang; // python, cpp...
  };

  const handleEditorDidMount = (editor, monaco) => {
    // Truyền editor instance ra ngoài cho ProblemSolve dùng gọi layout()
    if (onMount) onMount(editor);
    // Chỉ đăng ký provider một lần cho ngôn ngữ python
    if (!window.monacoPythonProviderRegistered) {
      window.monacoPythonProviderRegistered = true;
      
      const pythonFunctions = [
        'print', 'len', 'range', 'int', 'float', 'str', 'list', 'dict', 'set',
        'max', 'min', 'sum', 'abs', 'map', 'filter', 'input', 'type', 'enumerate', 'zip'
      ];

      monaco.languages.registerCompletionItemProvider('python', {
        provideCompletionItems: (model, position) => {
          const suggestions = [
            ...pythonFunctions.map(func => ({
              label: func,
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: `${func}($1)`,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: `Built-in function: ${func}()`
            })),
            {
              label: 'for',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: 'for ${1:i} in range(${2:n}):\n\t${3:pass}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'for loop'
            },
            {
              label: 'while',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: 'while ${1:condition}:\n\t${2:pass}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'while loop'
            },
            {
              label: 'def',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: 'def ${1:function_name}(${2:args}):\n\t${3:pass}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'function definition'
            },
            {
              label: 'ifmain',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: "if __name__ == '__main__':\n\t${1:pass}",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'main execution block'
            }
          ];
          return { suggestions };
        }
      });
    }
  };

  return (
    <div className="editor-container" style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%' }}>
      
      <div className="editor-header">
        <select value={language} onChange={handleLanguageChange}>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="csharp">C#</option>
        </select>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
        <Editor
          height="100%"
          language={getMonacoLanguage(language)}
          value={code}
          theme="light"
          onChange={handleEditorChange}
          onMount={handleEditorDidMount}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            quickSuggestions: true,
            suggestOnTriggerCharacters: true,
            snippetSuggestions: 'inline',
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
