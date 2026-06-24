// 同事数据类型
export interface Colleague {
  id: string;
  name: string;
  city: string;
  timezone: string;
  workHours: {
    start: string; // "09:00"
    end: string;   // "18:00"
  };
  team?: string;
  avatar?: string;
}

// 城市数据类型
export interface City {
  name: string;
  nameZh: string;
  country: string;
  countryZh: string;
  lat: number;
  lng: number;
  timezone: string;
}

// 状态类型
export type StatusType = 'working' | 'off' | 'sleep' | 'lunch' | 'weekend';

export interface Status {
  type: StatusType;
  icon: string;
  label: string;
  color: string;
}

// 推荐时段类型
export interface TimeSlot {
  rank: number;
  time: Date;
  timeStr: string;
  availableCount: number;
  totalCount: number;
  duration: number; // 小时
  cities: {
    name: string;
    localTime: string;
    available: boolean;
  }[];
}

// 地图投影类型
export interface MapProjection {
  (lon: number, lat: number): [number, number] | null;
}
