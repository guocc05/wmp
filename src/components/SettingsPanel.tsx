import type { Colleague } from '../types';

interface SettingsPanelProps {
  colleagues: Colleague[];
  onDeleteColleague: (id: string) => void;
  onResetToSample?: () => void;
  onClose: () => void;
}

const cityNames: Record<string, string> = {
  'Beijing': '北京', 'Shanghai': '上海', 'Shenzhen': '深圳', 'Hong Kong': '香港',
  'Guangzhou': '广州', 'Chengdu': '成都', 'Hangzhou': '杭州', 'Taipei': '台北',
  'Tokyo': '东京', 'Osaka': '大阪', 'Seoul': '首尔',
  'Singapore': '新加坡', 'Bangkok': '曼谷',
  'Mumbai': '孟买', 'Delhi': '德里', 'Dubai': '迪拜',
  'London': '伦敦', 'Paris': '巴黎', 'Berlin': '柏林', 'Amsterdam': '阿姆斯特丹',
  'New York': '纽约', 'San Francisco': '旧金山', 'Los Angeles': '洛杉矶',
  'Seattle': '西雅图', 'Chicago': '芝加哥', 'Toronto': '多伦多', 'Sydney': '悉尼',
  'Melbourne': '墨尔本',
};

export default function SettingsPanel({ colleagues, onDeleteColleague, onResetToSample, onClose }: SettingsPanelProps) {
  return (
    <div style={{
      position: 'absolute',
      top: 16,
      right: 16,
      width: 400,
      maxHeight: '80vh',
      overflow: 'auto',
      background: '#2a2a42',
      borderRadius: 16,
      boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
      border: '2px solid #3b82f6',
      zIndex: 1000,
      color: '#fff'
    }}>
      {/* 头部 */}
      <div style={{
        padding: 16,
        borderBottom: '1px solid #3d3d5c',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span style={{ fontSize: 18, fontWeight: 600 }}>👥 同事管理 ({colleagues.length}人)</span>
        <button
          onClick={onClose}
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: '#ef4444',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            fontSize: 16
          }}
        >
          ✕
        </button>
      </div>

      {/* 同事列表 */}
      <div style={{ padding: 16 }}>
        {colleagues.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>
            <p>暂无同事数据</p>
            {onResetToSample && (
              <button
                onClick={onResetToSample}
                style={{
                  marginTop: 12,
                  padding: '8px 16px',
                  background: '#3b82f6',
                  border: 'none',
                  borderRadius: 4,
                  color: '#fff',
                  cursor: 'pointer'
                }}
              >
                重置为示例数据
              </button>
            )}
          </div>
        ) : (
          colleagues.map(c => (
            <div key={c.id} style={{
              background: '#1a1a2e',
              borderRadius: 8,
              padding: 12,
              marginBottom: 8,
              border: '1px solid #3d3d5c'
            }}>
              <div style={{ fontWeight: 500, marginBottom: 4 }}>{c.name}</div>
              <div style={{ fontSize: 12, color: '#94a3b8' }}>
                📍 {cityNames[c.city] || c.city}
              </div>
              <div style={{ fontSize: 12, color: '#94a3b8' }}>
                💼 {c.team || '未知'} · {c.workHours.start}-{c.workHours.end}
              </div>
              <button
                onClick={() => onDeleteColleague(c.id)}
                style={{
                  marginTop: 8,
                  padding: '4px 12px',
                  fontSize: 12,
                  background: '#ef4444',
                  border: 'none',
                  borderRadius: 4,
                  color: '#fff',
                  cursor: 'pointer'
                }}
              >
                删除
              </button>
            </div>
          ))
        )}

        {/* 重置按钮 */}
        {colleagues.length > 0 && onResetToSample && (
          <button
            onClick={onResetToSample}
            style={{
              marginTop: 12,
              width: '100%',
              padding: '8px 16px',
              background: '#64748b',
              border: 'none',
              borderRadius: 4,
              color: '#fff',
              cursor: 'pointer',
              fontSize: 12
            }}
          >
            重置为示例数据
          </button>
        )}
      </div>
    </div>
  );
}