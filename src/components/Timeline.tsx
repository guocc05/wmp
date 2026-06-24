import { useState, useRef, useEffect } from 'react';
import { formatTime, formatDate } from '../utils/timezone';

interface TimelineProps {
  referenceTime: Date;
  onTimeChange: (time: Date) => void;
  userTimezone: string;
}

export default function Timeline({ referenceTime, onTimeChange, userTimezone }: TimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState(0);

  const now = new Date();

  // 计算当前位置
  useEffect(() => {
    const diffMs = referenceTime.getTime() - now.getTime();
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    const newPosition = Math.max(0, Math.min(100, (diffMs / sevenDaysMs) * 100));
    setPosition(newPosition);
  }, [referenceTime]);

  // 拖拽处理
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    updatePosition(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const updatePosition = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percentage);

    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    const diffMs = (percentage / 100) * sevenDaysMs;
    const newTime = new Date(now.getTime() + diffMs);
    onTimeChange(newTime);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  // 快捷跳转
  const quickJump = (label: string) => {
    const now = new Date();
    let targetTime: Date;

    switch (label) {
      case 'now':
        targetTime = new Date();
        break;
      case 'tomorrow-9am':
        targetTime = new Date(now);
        targetTime.setDate(targetTime.getDate() + 1);
        targetTime.setHours(9, 0, 0, 0);
        break;
      case 'next-monday-9am':
        targetTime = new Date(now);
        const daysUntilMonday = (8 - now.getDay()) % 7 || 7;
        targetTime.setDate(targetTime.getDate() + daysUntilMonday);
        targetTime.setHours(9, 0, 0, 0);
        break;
      case 'next-tuesday-9pm':
        targetTime = new Date(now);
        const daysUntilTuesday = (9 - now.getDay()) % 7 || 7;
        targetTime.setDate(targetTime.getDate() + daysUntilTuesday);
        targetTime.setHours(21, 0, 0, 0);
        break;
      default:
        return;
    }

    onTimeChange(targetTime);
  };

  // 使用统一的时区工具格式化显示时间
  const dateStr = formatDate(userTimezone, referenceTime);
  const timeStr = formatTime(userTimezone, referenceTime);

  return (
    <div style={{ background: '#12121e', borderTop: '1px solid #3d3d5c', padding: 16 }}>
      {/* 头部信息 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 14, color: '#94a3b8' }}>⏱️ 时间轴</span>
        <span style={{ fontSize: 14, color: '#64748b' }}>
          正在查看: {dateStr} {timeStr}
        </span>
      </div>

      {/* 时间轴轨道 */}
      <div
        ref={trackRef}
        style={{
          position: 'relative',
          height: 40,
          background: '#252542',
          borderRadius: 8,
          cursor: 'pointer'
        }}
        onMouseDown={handleMouseDown}
      >
        {/* 时间刻度 */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 32,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          padding: '0 8px',
          pointerEvents: 'none'
        }}>
          <span style={{ fontSize: 12, color: '#fff', fontWeight: 500 }}>现在</span>
          <span style={{ fontSize: 12, color: '#64748b' }}>+2h</span>
          <span style={{ fontSize: 12, color: '#64748b' }}>+6h</span>
          <span style={{ fontSize: 12, color: '#64748b' }}>明天</span>
          <span style={{ fontSize: 12, color: '#64748b' }}>后天</span>
          <span style={{ fontSize: 12, color: '#64748b' }}>下周一</span>
          <span style={{ fontSize: 12, color: '#64748b' }}>下周二</span>
        </div>

        {/* 已经过的时间 */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100%',
          background: 'rgba(59, 130, 246, 0.2)',
          borderRadius: '8px 0 0 8px',
          width: `${position}%`,
          pointerEvents: 'none'
        }} />

        {/* 滑块 */}
        <div style={{
          position: 'absolute',
          top: 8,
          width: 24,
          height: 24,
          borderRadius: 12,
          background: '#3b82f6',
          border: '3px solid #fff',
          cursor: isDragging ? 'grabbing' : 'grab',
          left: `calc(${position}% - 12px)`,
          transition: isDragging ? 'none' : 'transform 0.1s ease',
          transform: isDragging ? 'scale(1.1)' : 'scale(1)'
        }} />
      </div>

      {/* 快捷跳转按钮 */}
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button
          onClick={() => quickJump('now')}
          style={{
            padding: '6px 12px',
            fontSize: 12,
            background: '#252542',
            border: 'none',
            borderRadius: 4,
            color: '#94a3b8',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#3b82f6'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#252542'; e.currentTarget.style.color = '#94a3b8'; }}
        >
          现在
        </button>
        <button
          onClick={() => quickJump('tomorrow-9am')}
          style={{
            padding: '6px 12px',
            fontSize: 12,
            background: '#252542',
            border: 'none',
            borderRadius: 4,
            color: '#94a3b8',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#3b82f6'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#252542'; e.currentTarget.style.color = '#94a3b8'; }}
        >
          明天早9点
        </button>
        <button
          onClick={() => quickJump('next-monday-9am')}
          style={{
            padding: '6px 12px',
            fontSize: 12,
            background: '#252542',
            border: 'none',
            borderRadius: 4,
            color: '#94a3b8',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#3b82f6'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#252542'; e.currentTarget.style.color = '#94a3b8'; }}
        >
          下周一早9点
        </button>
        <button
          onClick={() => quickJump('next-tuesday-9pm')}
          style={{
            padding: '6px 12px',
            fontSize: 12,
            background: '#252542',
            border: 'none',
            borderRadius: 4,
            color: '#94a3b8',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#3b82f6'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#252542'; e.currentTarget.style.color = '#94a3b8'; }}
        >
          下周二晚9点
        </button>
      </div>
    </div>
  );
}
