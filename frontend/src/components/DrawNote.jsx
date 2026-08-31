/**
 * DrawNote.jsx
 *
 * Excalidraw v0.18+ canvas for problem notes.
 * Data is automatically synced and persisted in localStorage per problemId.
 */

import '@excalidraw/excalidraw/index.css';

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  lazy,
  Suspense,
} from 'react';
import '../styles/draw-note.css';

const ExcalidrawLazy = lazy(() =>
  import('@excalidraw/excalidraw').then((mod) => ({ default: mod.Excalidraw }))
);

const makeStorageKey = (problemId) =>
  `note_P${String(problemId).padStart(4, '0')}_data`;

const loadSceneData = (problemId) => {
  if (!problemId || problemId <= 0) return null;
  try {
    const raw = localStorage.getItem(makeStorageKey(problemId));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.elements)) {
        return parsed;
      }
    }
  } catch (_) {}
  return null;
};

const saveSceneData = (problemId, data) => {
  if (!problemId || problemId <= 0 || !data) return;
  try {
    localStorage.setItem(makeStorageKey(problemId), JSON.stringify(data));
  } catch (_) {}
};

const DrawNote = ({ problemId, theme = 'light' }) => {
  const excalidrawApiRef = useRef(null);
  const saveTimerRef = useRef(null);
  const latestDataRef = useRef(null);
  const currentProblemIdRef = useRef(problemId);
  const [showBadge, setShowBadge] = useState(false);

  // Cập nhật ref khi problemId thay đổi
  useEffect(() => {
    currentProblemIdRef.current = problemId;
  }, [problemId]);

  // Load initial data cho problemId hiện tại
  const [initialData] = useState(() => {
    const saved = loadSceneData(problemId);
    return saved || { elements: [], appState: { viewBackgroundColor: '#ffffff' } };
  });

  // Hàm flush lưu ngay lập tức
  const flushSave = useCallback(() => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    if (latestDataRef.current && currentProblemIdRef.current) {
      saveSceneData(currentProblemIdRef.current, latestDataRef.current);
    }
  }, []);

  // Lắng nghe sự kiện trước khi đóng trang / reload để lưu ngay lập tức
  useEffect(() => {
    const handleUnload = () => {
      flushSave();
    };

    window.addEventListener('beforeunload', handleUnload);
    window.addEventListener('pagehide', handleUnload);

    return () => {
      window.removeEventListener('beforeunload', handleUnload);
      window.removeEventListener('pagehide', handleUnload);
      flushSave();
    };
  }, [flushSave]);

  // Khi problemId thay đổi (chuyển bài tập)
  useEffect(() => {
    if (!excalidrawApiRef.current || !problemId || problemId <= 0) return;
    const saved = loadSceneData(problemId);
    if (saved) {
      excalidrawApiRef.current.updateScene(saved);
    } else {
      excalidrawApiRef.current.resetScene();
    }
  }, [problemId]);

  // Autosave khi vẽ (debounce 400ms)
  const handleChange = useCallback(
    (elements, appState) => {
      const dataToSave = {
        elements,
        appState: {
          viewBackgroundColor: appState.viewBackgroundColor,
          currentItemFontFamily: appState.currentItemFontFamily,
        },
      };
      latestDataRef.current = dataToSave;

      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        if (currentProblemIdRef.current) {
          saveSceneData(currentProblemIdRef.current, dataToSave);
          setShowBadge(true);
          setTimeout(() => setShowBadge(false), 1500);
        }
      }, 400);
    },
    []
  );

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Suspense
        fallback={
          <div className="draw-note-loading">
            <div className="spinner" />
            <span>Đang tải bảng vẽ...</span>
          </div>
        }
      >
        <ExcalidrawLazy
          initialData={initialData}
          theme={theme}
          onChange={handleChange}
          excalidrawAPI={(api) => {
            excalidrawApiRef.current = api;
            if (api && problemId && problemId > 0) {
              const saved = loadSceneData(problemId);
              if (saved) {
                api.updateScene(saved);
              }
            }
          }}
          UIOptions={{
            canvasActions: {
              saveAsImage: false,
              export: false,
              loadScene: false,
            },
          }}
        />
      </Suspense>

      <div className={`dn-save-badge ${showBadge ? 'visible' : ''}`}>
        ✓ Đã lưu tự động
      </div>
    </div>
  );
};

export default DrawNote;
