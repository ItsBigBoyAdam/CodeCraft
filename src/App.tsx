import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import ReactMarkdown from 'react-markdown';
import yaml from 'js-yaml';
import { transform } from 'sucrase';
import { 
  Play, 
  Download, 
  Upload, 
  Trash2, 
  Copy, 
  Sun, 
  Moon, 
  FileCode, 
  Maximize2, 
  Minimize2,
  Check,
  AlertCircle,
  Code2,
  FileJson,
  FileText,
  Settings2,
  Undo2,
  Redo2,
  Plus,
  X,
  Layout,
  Smartphone,
  Monitor
} from 'lucide-react';
import { 
  Panel, 
  Group as PanelGroup, 
  Separator as PanelResizeHandle 
} from 'react-resizable-panels';
import { Language, TEMPLATES } from './types/editor';
import { cn } from './lib/utils';

interface Tab {
  id: string;
  name: string;
  language: Language;
  code: string;
}

export default function App() {
  const [tabs, setTabs] = useState<Tab[]>([
    { id: '1', name: 'index.html', language: 'html', code: TEMPLATES.html }
  ]);
  const [activeTabId, setActiveTabId] = useState('1');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [previewContent, setPreviewContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editorRef = useRef<any>(null);

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    handleRun();
  }, [activeTab.code, activeTab.language]);

  const handleRun = () => {
    setError(null);
    const { code, language } = activeTab;
    try {
      if (language === 'json') {
        JSON.parse(code);
      } else if (language === 'yaml') {
        yaml.load(code);
      } else if (['xml', 'xml-xsl', 'xslt', 'mathml', 'smil', 'xforms', 'xinclude', 'rss', 'atom', 'rdf', 'xhtml'].includes(language)) {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(code, "text/xml");
        const parseError = xmlDoc.getElementsByTagName("parsererror");
        if (parseError.length > 0) {
          throw new Error(parseError[0].textContent || "Invalid XML structure");
        }
      }
      setPreviewContent(code);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const updateActiveTab = (updates: Partial<Tab>) => {
    setTabs(prev => prev.map(t => t.id === activeTabId ? { ...t, ...updates } : t));
  };

  const addTab = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newTab: Tab = {
      id: newId,
      name: `new-file-${tabs.length + 1}.html`,
      language: 'html',
      code: TEMPLATES.html
    };
    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newId);
  };

  const closeTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length === 1) return;
    const newTabs = tabs.filter(t => t.id !== id);
    setTabs(newTabs);
    if (activeTabId === id) {
      setActiveTabId(newTabs[newTabs.length - 1].id);
    }
  };

  const handleDownload = () => {
    const extensions: Record<Language, string> = {
      html: 'html',
      xhtml: 'xhtml',
      markdown: 'md',
      xml: 'xml',
      json: 'json',
      yaml: 'yaml',
      javascript: 'js',
      typescript: 'ts',
      python: 'py',
      css: 'css',
      svg: 'svg',
      'xml-xsl': 'xml',
      xslt: 'xslt',
      mathml: 'mathml',
      smil: 'smil',
      xforms: 'xml',
      xinclude: 'xml',
      php: 'php',
      wasm: 'wat',
      rss: 'xml',
      atom: 'xml',
      rdf: 'xml'
    };
    const blob = new Blob([activeTab.code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeTab.name.split('.')[0]}.${extensions[activeTab.language]}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const ext = file.name.split('.').pop()?.toLowerCase();
      const extMap: Record<string, Language> = {
        html: 'html',
        xhtml: 'xhtml',
        md: 'markdown',
        json: 'json',
        yaml: 'yaml',
        yml: 'yaml',
        js: 'javascript',
        ts: 'typescript',
        py: 'python',
        css: 'css',
        svg: 'svg',
        xml: 'xml',
        xslt: 'xslt',
        php: 'php',
        wat: 'wasm'
      };
      
      const newId = Math.random().toString(36).substr(2, 9);
      const newTab: Tab = {
        id: newId,
        name: file.name,
        language: (ext && extMap[ext]) ? extMap[ext] : 'html',
        code: content
      };
      setTabs(prev => [...prev, newTab]);
      setActiveTabId(newId);
    };
    reader.readAsText(file);
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear this tab?')) {
      updateActiveTab({ code: '' });
    }
  };

  const handleFormat = () => {
    const { code, language } = activeTab;
    try {
      if (language === 'json') {
        updateActiveTab({ code: JSON.stringify(JSON.parse(code), null, 2) });
      } else if (language === 'yaml') {
        updateActiveTab({ code: yaml.dump(yaml.load(code)) });
      }
    } catch (err: any) {
      setError("Format failed: " + err.message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(activeTab.code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const renderPreview = () => {
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Syntax Error</h3>
          <p className="text-muted-foreground font-mono text-sm bg-red-500/10 p-4 rounded-lg border border-red-500/20 max-w-md break-words">
            {error}
          </p>
        </div>
      );
    }

    const { code, language } = activeTab;

    switch (language) {
      case 'markdown':
        return (
          <div className="prose prose-sm dark:prose-invert max-w-none p-8 overflow-auto h-full markdown-body">
            <ReactMarkdown>{previewContent}</ReactMarkdown>
          </div>
        );
      case 'json':
        try {
          return (
            <pre className="p-8 font-mono text-sm overflow-auto h-full bg-zinc-950 text-emerald-400">
              {JSON.stringify(JSON.parse(code || '{}'), null, 2)}
            </pre>
          );
        } catch (e) {
          return <div className="p-8 text-red-500 font-mono text-sm">Invalid JSON</div>;
        }
      case 'yaml':
        try {
          return (
            <pre className="p-8 font-mono text-sm overflow-auto h-full bg-zinc-950 text-amber-400">
              {yaml.dump(yaml.load(code || ''))}
            </pre>
          );
        } catch (e) {
          return <div className="p-8 text-red-500 font-mono text-sm">Invalid YAML</div>;
        }
      case 'xml':
      case 'xslt':
      case 'xforms':
      case 'xinclude':
      case 'rss':
      case 'atom':
      case 'rdf':
      case 'wasm':
      case 'python':
        return (
          <pre className="p-8 font-mono text-sm overflow-auto h-full bg-zinc-950 text-blue-400">
            {previewContent}
          </pre>
        );
      case 'php':
        return (
          <div className="p-8 h-full overflow-auto bg-zinc-950">
             <pre className="font-mono text-sm text-indigo-300 mb-8">{previewContent}</pre>
             <div className="p-4 bg-zinc-900 rounded-lg border border-zinc-800">
                <h4 className="text-zinc-500 text-xs uppercase mb-2">Static Output Preview</h4>
                <div dangerouslySetInnerHTML={{ __html: previewContent.replace(/<\?php[\s\S]*?\?>/g, '') }} />
             </div>
          </div>
        );
      case 'xml-xsl':
        try {
          const parser = new DOMParser();
          const xml = parser.parseFromString(code, "text/xml");
          const xslId = code.match(/href="#([^"]+)"/)?.[1];
          if (!xslId) return <div className="p-8">No internal XSL stylesheet found. Use href="#id"</div>;
          
          const xslElement = xml.getElementById(xslId);
          if (!xslElement) return <div className="p-8">XSL stylesheet with id "{xslId}" not found.</div>;

          const xsltProcessor = new XSLTProcessor();
          xsltProcessor.importStylesheet(xslElement);
          const resultDocument = xsltProcessor.transformToFragment(xml, document);
          
          const container = document.createElement('div');
          container.appendChild(resultDocument);
          return <div className="p-8 h-full overflow-auto" dangerouslySetInnerHTML={{ __html: container.innerHTML }} />;
        } catch (e: any) {
          return <div className="p-8 text-red-500">XSLT Error: {e.message}</div>;
        }
      case 'typescript':
        try {
          const transpiled = transform(code, {
            transforms: ['typescript', 'imports'],
          }).code;
          return (
            <iframe
              title="preview"
              srcDoc={`<html><body><script>${transpiled}</script></body></html>`}
              className="w-full h-full border-none bg-white"
              sandbox="allow-scripts"
            />
          );
        } catch (e: any) {
          return <div className="p-8 text-red-500">TS Transpilation Error: {e.message}</div>;
        }
      case 'mathml':
        return (
          <div className="p-8 h-full overflow-auto flex items-center justify-center bg-white text-black">
            <div dangerouslySetInnerHTML={{ __html: previewContent }} />
          </div>
        );
      case 'html':
      case 'xhtml':
      case 'javascript':
      case 'css':
      case 'svg':
      case 'smil':
      default:
        const srcDoc = (language === 'html' || language === 'xhtml') ? previewContent : 
                      language === 'svg' ? previewContent :
                      language === 'smil' ? `<html><body>${previewContent}</body></html>` :
                      language === 'javascript' ? `<html><body><script>${previewContent}</script></body></html>` :
                      `<html><head><style>${previewContent}</style></head><body><div class="box"></div></body></html>`;
        
        return (
          <iframe
            title="preview"
            srcDoc={srcDoc}
            className="w-full h-full border-none bg-white"
            sandbox="allow-scripts"
          />
        );
    }
  };

  return (
    <div className={cn(
      "flex flex-col h-screen overflow-hidden transition-colors duration-300",
      theme === 'dark' ? "bg-zinc-950 text-zinc-100" : "bg-zinc-50 text-zinc-900"
    )}>
      {/* Toolbar */}
      <header className={cn(
        "flex flex-col border-b",
        theme === 'dark' ? "border-zinc-800 bg-zinc-900/50" : "border-zinc-200 bg-white"
      )}>
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                <Code2 className="w-5 h-5" />
              </div>
              <h1 className="font-bold tracking-tight hidden sm:block">CodeCraft</h1>
            </div>

            <div className="h-6 w-px bg-zinc-700 mx-2 hidden sm:block" />

            <select
              value={activeTab.language}
              onChange={(e) => {
                const newLang = e.target.value as Language;
                updateActiveTab({ 
                  language: newLang, 
                  code: TEMPLATES[newLang],
                  name: `file.${newLang === 'javascript' ? 'js' : newLang === 'typescript' ? 'ts' : newLang === 'python' ? 'py' : newLang === 'markdown' ? 'md' : newLang}`
                });
              }}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium outline-none border transition-all",
                theme === 'dark' 
                  ? "bg-zinc-800 border-zinc-700 hover:border-zinc-600" 
                  : "bg-zinc-100 border-zinc-200 hover:border-zinc-300"
              )}
            >
              <optgroup label="Web">
                <option value="html">HTML5</option>
                <option value="xhtml">XHTML</option>
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="css">CSS3</option>
                <option value="svg">SVG</option>
              </optgroup>
              <optgroup label="Content">
                <option value="markdown">Markdown</option>
                <option value="mathml">MathML</option>
                <option value="smil">SMIL</option>
              </optgroup>
              <optgroup label="Data & Logic">
                <option value="json">JSON</option>
                <option value="yaml">YAML</option>
                <option value="xml">XML</option>
                <option value="python">Python</option>
                <option value="rss">RSS Feed</option>
                <option value="atom">Atom Feed</option>
                <option value="rdf">RDF Metadata</option>
                <option value="xml-xsl">XML + XSL</option>
                <option value="xslt">XSLT</option>
                <option value="xforms">XForms</option>
                <option value="xinclude">XInclude</option>
              </optgroup>
              <optgroup label="Other">
                <option value="php">PHP (Static)</option>
                <option value="wasm">WebAssembly (WAT)</option>
              </optgroup>
            </select>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={handleRun}
              className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20"
            >
              <Play className="w-4 h-4" />
              <span className="hidden md:inline">Run</span>
            </button>

            <div className="h-6 w-px bg-zinc-700 mx-1 hidden sm:block" />

            <div className="hidden sm:flex items-center gap-1">
              <button
                onClick={() => editorRef.current?.trigger('keyboard', 'undo', null)}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  theme === 'dark' ? "hover:bg-zinc-800" : "hover:bg-zinc-200"
                )}
                title="Undo"
              >
                <Undo2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => editorRef.current?.trigger('keyboard', 'redo', null)}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  theme === 'dark' ? "hover:bg-zinc-800" : "hover:bg-zinc-200"
                )}
                title="Redo"
              >
                <Redo2 className="w-4 h-4" />
              </button>
            </div>

            <div className="h-6 w-px bg-zinc-700 mx-1 hidden sm:block" />

            <button
              onClick={() => updateActiveTab({ code: TEMPLATES[activeTab.language] })}
              className={cn(
                "p-2 rounded-md transition-colors",
                theme === 'dark' ? "hover:bg-zinc-800" : "hover:bg-zinc-200"
              )}
              title="Reset to Template"
            >
              <FileCode className="w-4 h-4" />
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                "p-2 rounded-md transition-colors",
                theme === 'dark' ? "hover:bg-zinc-800" : "hover:bg-zinc-200"
              )}
              title="Import File"
            >
              <Upload className="w-4 h-4" />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImport}
              className="hidden"
            />

            <button
              onClick={handleDownload}
              className={cn(
                "p-2 rounded-md transition-colors",
                theme === 'dark' ? "hover:bg-zinc-800" : "hover:bg-zinc-200"
              )}
              title="Download Code"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={handleFormat}
              className={cn(
                "p-2 rounded-md transition-colors hidden sm:block",
                theme === 'dark' ? "hover:bg-zinc-800" : "hover:bg-zinc-200"
              )}
              title="Format Code"
            >
              <Settings2 className="w-4 h-4" />
            </button>

            <button
              onClick={handleClear}
              className={cn(
                "p-2 rounded-md transition-colors text-red-500",
                theme === 'dark' ? "hover:bg-red-500/10" : "hover:bg-red-50"
              )}
              title="Clear Tab"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <div className="h-6 w-px bg-zinc-700 mx-1" />

            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={cn(
                "p-2 rounded-md transition-colors",
                theme === 'dark' ? "hover:bg-zinc-800" : "hover:bg-zinc-200"
              )}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className={cn(
          "flex items-center px-2 gap-1 overflow-x-auto no-scrollbar",
          theme === 'dark' ? "bg-zinc-950/50" : "bg-zinc-100/50"
        )}>
          {tabs.map(tab => (
            <div
              key={tab.id}
              onClick={() => setActiveTabId(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 text-xs font-medium cursor-pointer transition-all border-t-2 min-w-[120px] max-w-[200px]",
                activeTabId === tab.id 
                  ? (theme === 'dark' ? "bg-zinc-900 border-indigo-500 text-white" : "bg-white border-indigo-500 text-zinc-900")
                  : (theme === 'dark' ? "border-transparent text-zinc-500 hover:bg-zinc-900/50" : "border-transparent text-zinc-400 hover:bg-white/50")
              )}
            >
              <FileText className="w-3 h-3" />
              <span className="truncate flex-1">{tab.name}</span>
              {tabs.length > 1 && (
                <button
                  onClick={(e) => closeTab(tab.id, e)}
                  className="p-0.5 rounded-md hover:bg-zinc-700/50 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
          <button
            onClick={addTab}
            className={cn(
              "p-2 text-zinc-500 hover:text-indigo-500 transition-colors",
              theme === 'dark' ? "hover:bg-zinc-900" : "hover:bg-white"
            )}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <PanelGroup orientation={isMobile ? "vertical" : "horizontal"}>
          <Panel defaultSize={50} minSize={20}>
            <div className="h-full flex flex-col relative">
              <div className={cn(
                "absolute top-4 right-8 z-10 flex gap-2",
                theme === 'dark' ? "text-zinc-400" : "text-zinc-500"
              )}>
                <button
                  onClick={handleCopy}
                  className={cn(
                    "p-1.5 rounded-md bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 hover:bg-zinc-800 transition-all",
                    isCopied && "text-emerald-500 border-emerald-500/50"
                  )}
                >
                  {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <Editor
                height="100%"
                language={
                  ['xml-xsl', 'xslt', 'mathml', 'smil', 'xforms', 'xinclude', 'rss', 'atom', 'rdf', 'xhtml'].includes(activeTab.language)
                  ? 'xml' 
                  : activeTab.language === 'wasm' ? 'wasm' : activeTab.language
                }
                theme={theme === 'dark' ? 'vs-dark' : 'light'}
                value={activeTab.code}
                onMount={(editor) => editorRef.current = editor}
                onChange={(value) => updateActiveTab({ code: value || '' })}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  lineNumbers: 'on',
                  roundedSelection: true,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 20 },
                  wordWrap: 'on',
                  scrollbar: {
                    vertical: 'visible',
                    horizontal: 'visible',
                    useShadows: false,
                    verticalScrollbarSize: 10,
                    horizontalScrollbarSize: 10
                  }
                }}
              />
            </div>
          </Panel>

          <PanelResizeHandle className={cn(
            isMobile ? "h-1.5" : "w-1.5",
            "transition-colors hover:bg-indigo-600/50",
            theme === 'dark' ? "bg-zinc-800" : "bg-zinc-200"
          )} />

          <Panel defaultSize={50} minSize={20}>
            <div className={cn(
              "h-full overflow-hidden flex flex-col",
              theme === 'dark' ? "bg-zinc-900" : "bg-white"
            )}>
              <div className={cn(
                "px-4 py-2 border-b flex items-center justify-between text-xs font-semibold uppercase tracking-wider",
                theme === 'dark' ? "bg-zinc-900/80 border-zinc-800 text-zinc-500" : "bg-zinc-50 border-zinc-200 text-zinc-400"
              )}>
                <div className="flex items-center gap-2">
                  {isMobile ? <Smartphone className="w-3 h-3" /> : <Monitor className="w-3 h-3" />}
                  <span>Live Preview</span>
                </div>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-amber-500/50" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
                </div>
              </div>
              <div className="flex-1 overflow-auto">
                {renderPreview()}
              </div>
            </div>
          </Panel>
        </PanelGroup>
      </main>

      {/* Footer / Status Bar */}
      <footer className={cn(
        "px-4 py-1.5 border-t text-[10px] sm:text-xs flex items-center justify-between",
        theme === 'dark' ? "bg-zinc-900 border-zinc-800 text-zinc-500" : "bg-white border-zinc-200 text-zinc-400"
      )}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className={cn("w-2 h-2 rounded-full", error ? "bg-red-500" : "bg-emerald-500")} />
            <span>{error ? 'Error detected' : 'Ready'}</span>
          </div>
          <span className="hidden sm:inline">UTF-8</span>
          <span className="hidden sm:inline">{activeTab.language.toUpperCase()}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Lines: {activeTab.code.split('\n').length}</span>
          <span>Characters: {activeTab.code.length}</span>
        </div>
      </footer>
    </div>
  );
}
