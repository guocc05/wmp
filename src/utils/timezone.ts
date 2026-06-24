import { DateTime } from 'luxon';
import type { Status, StatusType, Colleague } from '../types';

/**
 * 统一的时区工具模块
 * 使用 Luxon 库处理所有时区相关计算，支持夏令时等复杂情况
 */

// 本地存储键名
const STORAGE_KEY = 'timezone-colleague-map-data';

/**
 * 保存同事数据到本地存储
 */
export function saveColleagues(colleagues: Colleague[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(colleagues));
  } catch (error) {
    console.error('保存数据失败:', error);
  }
}

/**
 * 从本地存储加载同事数据
 */
export function loadColleagues(): Colleague[] | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('加载数据失败:', error);
  }
  return null;
}

/**
 * 清除本地存储的同事数据
 */
export function clearColleagues(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('清除数据失败:', error);
  }
}

// 状态配置
const STATUS_CONFIG: Record<StatusType, Omit<Status, 'type'>> = {
  working: { icon: '💼', label: '工作中', color: '#22c55e' },
  off: { icon: '🏠', label: '下班', color: '#3b82f6' },
  sleep: { icon: '😴', label: '睡眠中', color: '#6b7280' },
  lunch: { icon: '🍱', label: '午休', color: '#f59e0b' },
  weekend: { icon: '🎉', label: '周末', color: '#8b5cf6' },
};

/**
 * 获取指定时区的本地时间
 */
export function getLocalTime(timezone: string, referenceTime?: Date): DateTime {
  const now = referenceTime ? DateTime.fromJSDate(referenceTime) : DateTime.now();
  return now.setZone(timezone);
}

/**
 * 格式化时间为 HH:mm
 */
export function formatTime(timezone: string, referenceTime?: Date): string {
  const localTime = getLocalTime(timezone, referenceTime);
  return localTime.toFormat('HH:mm');
}

/**
 * 格式化时间为完整字符串
 */
export function formatTimeFull(timezone: string, referenceTime?: Date): string {
  const localTime = getLocalTime(timezone, referenceTime);
  return localTime.toFormat('HH:mm:ss');
}

/**
 * 格式化日期
 */
export function formatDate(timezone: string, referenceTime?: Date): string {
  const localTime = getLocalTime(timezone, referenceTime);
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return `${weekdays[localTime.weekday % 7]} ${localTime.month}/${localTime.day}`;
}

/**
 * 格式化日期时间
 */
export function formatDateTime(timezone: string, referenceTime?: Date): string {
  const localTime = getLocalTime(timezone, referenceTime);
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return `${weekdays[localTime.weekday % 7]} ${localTime.month}/${localTime.day} ${localTime.toFormat('HH:mm')}`;
}

/**
 * 判断某时刻的状态
 */
export function getStatus(
  timezone: string,
  workHours: { start: string; end: string },
  referenceTime?: Date
): Status {
  const localTime = getLocalTime(timezone, referenceTime);
  const hour = localTime.hour;
  const weekday = localTime.weekday; // 1=周一, 7=周日

  const [workStartHour] = workHours.start.split(':').map(Number);
  const [workEndHour] = workHours.end.split(':').map(Number);

  // 周末检查
  const isWeekend = weekday === 6 || weekday === 7;
  if (isWeekend && (hour < workStartHour || hour >= workEndHour)) {
    return { type: 'weekend', ...STATUS_CONFIG.weekend };
  }

  // 睡眠时段 (22:00 - 06:00)
  if (hour >= 22 || hour < 6) {
    return { type: 'sleep', ...STATUS_CONFIG.sleep };
  }

  // 午休时段 (12:00 - 13:00)
  if (hour >= 12 && hour < 13) {
    return { type: 'lunch', ...STATUS_CONFIG.lunch };
  }

  // 工作时段
  if (hour >= workStartHour && hour < workEndHour) {
    return { type: 'working', ...STATUS_CONFIG.working };
  }

  // 下班
  return { type: 'off', ...STATUS_CONFIG.off };
}

/**
 * 检查某时刻是否在工作时间内
 */
export function isWorkingHour(
  timezone: string,
  workHours: { start: string; end: string },
  referenceTime?: Date
): boolean {
  const status = getStatus(timezone, workHours, referenceTime);
  return status.type === 'working';
}

/**
 * 获取时区偏移（小时）
 */
export function getTimezoneOffsetHours(timezone: string, referenceTime?: Date): number {
  const localTime = getLocalTime(timezone, referenceTime);
  return localTime.offset / 60; // Luxon offset is in minutes
}

/**
 * 获取时区显示名称
 */
export function getTimezoneDisplayName(timezone: string, referenceTime?: Date): string {
  const localTime = getLocalTime(timezone, referenceTime);
  const offsetHours = localTime.offset / 60;
  const offsetStr = offsetHours >= 0 ? `+${offsetHours}` : `${offsetHours}`;
  return `UTC${offsetStr}`;
}

/**
 * 计算昼夜分界线（简化算法）
 * 返回太阳直射点的经度
 */
export function getTerminatorOffset(referenceTime?: Date): number {
  const now = referenceTime ? DateTime.fromJSDate(referenceTime) : DateTime.now();
  const utcTime = now.setZone('UTC');
  // UTC 时间的小时数决定了太阳的位置
  // 12:00 UTC 时，太阳在 0° 经线（伦敦附近）
  const utcHour = utcTime.hour + utcTime.minute / 60;
  // 每小时太阳移动 15° 经度
  const sunLongitude = (utcHour - 12) * 15;
  return sunLongitude;
}

/**
 * 判断某点是否在夜间
 */
export function isNight(lng: number, terminatorOffset: number): boolean {
  // 昼夜分界线大约在太阳经度 ±90° 的位置
  const nightStart = terminatorOffset + 90;
  const nightEnd = terminatorOffset - 90;

  // 处理经度范围 [-180, 180]
  if (nightStart > 180) {
    return lng > nightStart - 360 || lng < nightEnd;
  } else if (nightEnd < -180) {
    return lng > nightStart || lng < nightEnd + 360;
  } else {
    return lng > nightStart || lng < nightEnd;
  }
}

/**
 * 找出最佳会议时段
 */
export function findBestTimeSlots(
  colleagues: Colleague[],
  referenceTime: Date,
  daysToSearch: number = 7,
  stepMinutes: number = 30
): Array<{
  time: DateTime;
  availableColleagues: Colleague[];
  duration: number;
  score: number;
}> {
  const results: Array<{
    time: DateTime;
    availableColleagues: Colleague[];
    score: number;
  }> = [];

  const start = DateTime.fromJSDate(referenceTime);
  const end = start.plus({ days: daysToSearch });

  // 遍历每个时段
  let current = start;
  while (current < end) {
    const availableColleagues = colleagues.filter(c => {
      const status = getStatus(c.timezone, c.workHours, current.toJSDate());
      return status.type === 'working';
    });

    if (availableColleagues.length > 0) {
      results.push({
        time: current,
        availableColleagues,
        score: availableColleagues.length,
      });
    }

    current = current.plus({ minutes: stepMinutes });
  }

  // 按可用人数排序
  results.sort((a, b) => b.score - a.score);

  // 找出连续时段并合并
  const merged: Array<{
    time: DateTime;
    availableColleagues: Colleague[];
    duration: number;
    score: number;
  }> = [];

  let i = 0;
  while (i < results.length) {
    const startSlot = results[i];
    let duration = 0.5; // 30 分钟 = 0.5 小时

    // 找连续时段
    let j = i + 1;
    while (j < results.length) {
      const diff = results[j].time.diff(results[j - 1].time, 'minutes').minutes;
      if (diff === stepMinutes && results[j].score === startSlot.score) {
        duration += 0.5;
        j++;
      } else {
        break;
      }
    }

    merged.push({
      ...startSlot,
      duration,
    });

    i = j;
  }

  // 取前 10 个最佳时段
  return merged.slice(0, 10);
}

/**
 * 格式化 DateTime 为显示字符串
 */
export function formatDateTimeDisplay(dt: DateTime, timezone: string): string {
  const localTime = dt.setZone(timezone);
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return `${weekdays[localTime.weekday % 7]} ${localTime.toFormat('HH:mm')}`;
}
