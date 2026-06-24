import { useState } from 'react';
import { formatTime, formatDate, isWorkingHour } from '../utils/timezone';
import type { Colleague } from '../types';

interface RecommendPanelProps {
  colleagues: Colleague[];
  referenceTime: Date;
  userTimezone: string;
  onJumpToTime: (time: Date) => void;
  onClose: () => void;
}

const cityNames: Record<string, string> = {
  'Beijing': '北京', 'Shanghai': '上海', 'Shenzhen': '深圳', 'Guangzhou': '广州',
  'Chengdu': '成都', 'Hangzhou': '杭州', 'Hong Kong': '香港', 'Taipei': '台北',
  'Tokyo': '东京', 'Osaka': '大阪', 'Seoul': '首尔',
  'Singapore': '新加坡', 'Bangkok': '曼谷',
  'Mumbai': '孟买', 'Delhi': '德里', 'Dubai': '迪拜',
  'London': '伦敦', 'Paris': '巴黎', 'Berlin': '柏林', 'Amsterdam': '阿姆斯特丹',
  'New York': '纽约', 'San Francisco': '旧金山', 'Los Angeles': '洛杉矶',
  'Seattle': '西雅图', 'Chicago': '芝加哥', 'Toronto': '多伦多',
  'Sydney': '悉尼', 'Melbourne': '墨尔本',
};

export default function RecommendPanel({ colleagues, userTimezone, onJumpToTime, onClose }: RecommendPanelProps) {
  // 选中要参与会议的同事
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(colleagues.map(c => c.id)));
  const [slots, setSlots] = useState<Array<{ time: Date; availableCount: number; colleagues: Colleague[] }>>([]);

  // 切换同事选中状态
  const toggleColleague = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedIds(newSet);
  };

  // 全选/取消全选
  const toggleAll = () => {
    if (selectedIds.size === colleagues.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(colleagues.map(c => c.id)));
    }
  };

  // 计算推荐时段
  const calculateSlots = () => {
    const selectedColleagues = colleagues.filter(c => selectedIds.has(c.id));
    if (selectedColleagues.length === 0) {
      alert('请至少选择一位同事');
      return;
    }

    const results: Array<{ time: Date; availableCount: number; colleagues: Colleague[] }> = [];
    const start = new Date();

    // 遍历未来7天，每30分钟检查一次
    for (let i = 0; i < 7 * 24 * 2; i++) {
      const checkTime = new Date(start.getTime() + i * 30 * 60 * 1000);
      // 使用统一的时区工具判断是否在工作时间
      const available = selectedColleagues.filter(c => isWorkingHour(c.timezone, c.workHours, checkTime));

      if (available.length >= Math.ceil(selectedColleagues.length * 0.5)) {
        results.push({
          time: checkTime,
          availableCount: available.length,
          colleagues: available
        });
      }
    }

    // 按可用人数排序
    results.sort((a, b) => b.availableCount - a.availableCount);
    setSlots(results.slice(0, 10));
  };

  // 使用统一的时区工具格式化日期时间
  const formatDateStr = (time: Date): string => {
    const dateStr = formatDate(userTimezone, time);
    const timeStr = formatTime(userTimezone, time);
    return `${dateStr} ${timeStr}`;
  };

  return (
    <div style={{
      position: 'absolute',
      top: 16,
      left: 16,
      width: 500,
      maxHeight: '85vh',
      overflow: 'auto',
      background: '#2a2a42',
      borderRadius: 16,
      boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
      border: '2px solid #f59e0b',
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
        <span style={{ fontSize: 18, fontWeight: 600 }}>💡 会议时段推荐</span>
        <button onClick={onClose} style={{
          width: 32, height: 32, borderRadius: 8, background: '#ef4444', border: 'none', color: '#fff', cursor: 'pointer', fontSize: 16
        }}>✕</button>
      </div>

      {/* 选择参会同事 */}
      <div style={{ padding: 16, borderBottom: '1px solid #3d3d5c' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 14, fontWeight: 500 }}>选择参会同事 ({selectedIds.size}/{colleagues.length})</span>
          <button onClick={toggleAll} style={{
            padding: '4px 12px', background: '#3b82f6', border: 'none', borderRadius: 4, color: '#fff', fontSize: 12, cursor: 'pointer'
          }}>
            {selectedIds.size === colleagues.length ? '取消全选' : '全选'}
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {colleagues.map(c => (
            <div
              key={c.id}
              onClick={() => toggleColleague(c.id)}
              style={{
                padding: '6px 12px',
                borderRadius: 20,
                cursor: 'pointer',
                background: selectedIds.has(c.id) ? '#22c55e' : '#1a1a2e',
                border: selectedIds.has(c.id) ? '1px solid #22c55e' : '1px solid #3d3d5c',
                fontSize: 13,
                transition: 'all 0.2s'
              }}
            >
              {selectedIds.has(c.id) ? '✓ ' : ''}{c.name}
              <span style={{ color: '#94a3b8', marginLeft: 4, fontSize: 11 }}>
                {cityNames[c.city] || c.city}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={calculateSlots}
          style={{
            marginTop: 16,
            width: '100%',
            padding: '12px',
            background: '#f59e0b',
            border: 'none',
            borderRadius: 8,
            color: '#000',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          🔍 计算推荐时段
        </button>
      </div>

      {/* 推荐结果 */}
      <div style={{ padding: 16 }}>
        {slots.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>
            选择参会同事后，点击"计算推荐时段"
          </div>
        ) : (
          slots.map((slot, index) => (
            <div key={index} style={{
              background: '#1a1a2e',
              borderRadius: 8,
              padding: 12,
              marginBottom: 8,
              border: index === 0 ? '1px solid #f59e0b' : '1px solid #3d3d5c'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 18 }}>{index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : ''}</span>
                  <span style={{ fontWeight: 500, fontSize: 16 }}>{formatDateStr(slot.time)}</span>
                </div>
                {index === 0 && <span style={{ background: '#f59e0b', color: '#000', padding: '2px 8px', borderRadius: 4, fontSize: 12 }}>推荐</span>}
              </div>

              <div style={{ fontSize: 14, color: '#94a3b8', marginBottom: 8 }}>
                ✅ {slot.availableCount}/{selectedIds.size} 人可参会
              </div>

              <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>
                参会: {slot.colleagues.slice(0, 5).map(c => c.name).join(', ')}{slot.colleagues.length > 5 ? ` +${slot.colleagues.length - 5}` : ''}
              </div>

              <button
                onClick={() => { onJumpToTime(slot.time); onClose(); }}
                style={{
                  padding: '8px 16px',
                  background: '#3b82f6',
                  border: 'none',
                  borderRadius: 4,
                  color: '#fff',
                  fontSize: 13,
                  cursor: 'pointer'
                }}
              >
                📍 跳转到此时段
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}