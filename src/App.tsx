import { useState } from 'react';
import WorldMap from './components/WorldMap';
import Timeline from './components/Timeline';
import RecommendPanel from './components/RecommendPanel';
import SettingsPanel from './components/SettingsPanel';
import AddColleaguePanel from './components/AddColleaguePanel';
import { sampleColleagues } from './data/cities';
import { formatTime, formatDate, saveColleagues, loadColleagues } from './utils/timezone';
import './index.css';

const USER_TIMEZONE = 'Asia/Shanghai';

function App() {
  const [referenceTime, setReferenceTime] = useState(new Date());
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [showRecommend, setShowRecommend] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

  // 初始化时尝试从本地存储加载同事数据
  const [colleagues, setColleagues] = useState(() => {
    const saved = loadColleagues();
    return saved || sampleColleagues;
  });

  const currentTimeStr = formatTime(USER_TIMEZONE, referenceTime);
  const currentDateStr = formatDate(USER_TIMEZONE, referenceTime);

  // 保存同事数据到本地存储
  const updateColleagues = (newColleagues: typeof colleagues) => {
    setColleagues(newColleagues);
    saveColleagues(newColleagues);
  };

  const handleExport = () => {
    const data = JSON.stringify(colleagues, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'colleagues.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string);
          if (Array.isArray(data)) {
            updateColleagues(data);
            alert(`成功导入 ${data.length} 位同事`);
          } else {
            alert('无效的数据格式');
          }
        } catch {
          alert('解析文件失败');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleAddColleague = (colleague: any) => {
    updateColleagues([...colleagues, colleague]);
    setShowAdd(false);
  };

  const handleDeleteColleague = (id: string) => {
    updateColleagues(colleagues.filter(c => c.id !== id));
  };

  const handleResetToSample = () => {
    if (confirm('确定要重置为示例数据吗？当前数据将被覆盖。')) {
      updateColleagues(sampleColleagues);
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#0a0a12' }}>
      {/* 头部 */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', background: '#12121e', borderBottom: '1px solid #3d3d5c' }}>
        {/* 时间按钮 */}
        <div
          onClick={() => setShowRecommend(!showRecommend)}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
        >
          <span style={{ fontSize: '32px', fontWeight: 600, color: '#f8fafc' }}>{currentTimeStr}</span>
          <span style={{ fontSize: '14px', color: '#94a3b8' }}>{currentDateStr}</span>
          <span style={{ fontSize: '12px', color: '#64748b' }}>点击查看推荐时段 ↓</span>
        </div>

        {/* 按钮 */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setShowSettings(true)}
            title="同事管理"
            style={{ width: 40, height: 40, borderRadius: 8, background: '#252542', border: 'none', fontSize: 16, cursor: 'pointer' }}
          >
            ⚙️
          </button>
          <button
            onClick={() => setShowAdd(true)}
            title="添加同事"
            style={{ width: 40, height: 40, borderRadius: 8, background: '#252542', border: 'none', fontSize: 16, cursor: 'pointer' }}
          >
            ➕
          </button>
          <button
            onClick={handleExport}
            title="导出数据"
            style={{ width: 40, height: 40, borderRadius: 8, background: '#252542', border: 'none', fontSize: 16, cursor: 'pointer' }}
          >
            📋
          </button>
          <button
            onClick={handleImport}
            title="导入数据"
            style={{ width: 40, height: 40, borderRadius: 8, background: '#252542', border: 'none', fontSize: 16, cursor: 'pointer' }}
          >
            📥
          </button>
        </div>
      </header>

      {/* 地图区域 */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {showRecommend && (
          <RecommendPanel
            colleagues={colleagues}
            referenceTime={referenceTime}
            userTimezone={USER_TIMEZONE}
            onJumpToTime={(t) => setReferenceTime(t)}
            onClose={() => setShowRecommend(false)}
          />
        )}
        {showSettings && (
          <SettingsPanel
            colleagues={colleagues}
            onDeleteColleague={handleDeleteColleague}
            onResetToSample={handleResetToSample}
            onClose={() => setShowSettings(false)}
          />
        )}
        {showAdd && (
          <AddColleaguePanel
            onAdd={handleAddColleague}
            onClose={() => setShowAdd(false)}
          />
        )}
        <WorldMap
          colleagues={colleagues}
          referenceTime={referenceTime}
          selectedCity={selectedCity}
          onCitySelect={(c) => setSelectedCity(c)}
        />
      </div>

      {/* 时间轴 */}
      <Timeline
        referenceTime={referenceTime}
        onTimeChange={(t) => setReferenceTime(t)}
        userTimezone={USER_TIMEZONE}
      />
    </div>
  );
}

export default App;
