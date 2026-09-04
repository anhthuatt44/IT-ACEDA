import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Code2, RotateCcw, Check, Copy } from 'lucide-react';

const LANGUAGE_TEMPLATES = {
  python: `# Viết giải thuật của bạn ở đây
def solve():
    pass

if __name__ == '__main__':
    solve()
`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    
    // Viết code của bạn ở đây
    return 0;
}
`,
  csharp: `using System;

class Program {
    static void Main() {
        // Viết code của bạn ở đây
    }
}
`
};

const CodeEditor = ({ code, setCode, language, setLanguage, onMount }) => {
  const [copied, setCopied] = useState(false);

  const handleEditorChange = (value) => {
    setCode(value);
  };

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    // If the current code is empty or matches another template, auto-fill template
    if (!code || Object.values(LANGUAGE_TEMPLATES).some(t => t.trim() === code.trim())) {
      setCode(LANGUAGE_TEMPLATES[newLang] || '');
    }
  };

  const handleResetCode = () => {
    if (window.confirm('Bạn có chắc muốn đặt lại mã nguồn về khung mẫu mặc định?')) {
      setCode(LANGUAGE_TEMPLATES[language] || '');
    }
  };

  const handleCopyCode = () => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const getMonacoLanguage = (lang) => {
    if (lang === 'csharp') return 'csharp';
    return lang; // python, cpp...
  };

  const handleEditorDidMount = (editor, monaco) => {
    if (onMount) onMount(editor);

    // Register custom completions for Python once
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
              detail: `Hàm dựng sẵn: ${func}()`
            })),
            {
              label: 'def',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: 'def ${1:function_name}(${2:args}):\n\t${3:pass}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Định nghĩa hàm'
            },
            {
              label: 'ifmain',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: "if __name__ == '__main__':\n\t${1:solve()}",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Khối thực thi chính'
            }
          ];
          return { suggestions };
        }
      });
    }
  };

  return (
    <div className="editor-container" style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: '#0F172A' }}>
      
      {/* ─── Editor Toolbar ───────────────────────────────────────── */}
      <div style={{
        height: '40px',
        minHeight: '40px',
        backgroundColor: '#1E293B',
        borderBottom: '1px solid #334155',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 12px',
        boxSizing: 'border-box'
      }}>
        {/* Language selector with icon */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Code2 size={15} color="#FF6B00" />
          <select
            value={language}
            onChange={handleLanguageChange}
            style={{
              padding: '4px 10px',
              borderRadius: 6,
              border: '1px solid #334155',
              background: '#0F172A',
              color: '#F1F5F9',
              outline: 'none',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit'
            }}
          >
            <option value="python">Python 3.11</option>
            <option value="cpp">C++ 17</option>
            <option value="csharp">C# (.NET 8)</option>
          </select>
        </div>

        {/* Action utility buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            onClick={handleCopyCode}
            type="button"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '4px 8px',
              borderRadius: 5,
              border: '1px solid #334155',
              background: 'transparent',
              color: copied ? '#22C55E' : '#94A3B8',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
            title="Sao chép toàn bộ code"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span>{copied ? 'Đã sao chép' : 'Sao chép'}</span>
          </button>

          <button
            onClick={handleResetCode}
            type="button"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '4px 8px',
              borderRadius: 5,
              border: '1px solid #334155',
              background: 'transparent',
              color: '#94A3B8',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
            title="Khôi phục mã mẫu ban đầu"
          >
            <RotateCcw size={12} />
            <span>Mẫu ban đầu</span>
          </button>
        </div>
      </div>

      {/* ─── Monaco Editor (Dark Theme) ───────────────────────────── */}
      <div style={{ flex: 1, minHeight: 0, overflow: 'hidden', background: '#0F172A' }}>
        <Editor
          height="100%"
          language={getMonacoLanguage(language)}
          value={code}
          theme="vs-dark"
          onChange={handleEditorChange}
          onMount={handleEditorDidMount}
          options={{
            minimap: { enabled: false },
            fontSize: 13.5,
            lineHeight: 22,
            fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
            fontLigatures: true,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            quickSuggestions: true,
            suggestOnTriggerCharacters: true,
            snippetSuggestions: 'inline',
            cursorBlinking: 'smooth',
            smoothScrolling: true,
            padding: { top: 12, bottom: 12 },
            renderLineHighlight: 'all',
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
