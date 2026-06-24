import type { City, Colleague } from '../types';

// 全球主要城市数据
export const cities: City[] = [
  // 中国
  { name: 'Beijing', nameZh: '北京', country: 'China', countryZh: '中国', lat: 39.9042, lng: 116.4074, timezone: 'Asia/Shanghai' },
  { name: 'Shanghai', nameZh: '上海', country: 'China', countryZh: '中国', lat: 31.2304, lng: 121.4737, timezone: 'Asia/Shanghai' },
  { name: 'Shenzhen', nameZh: '深圳', country: 'China', countryZh: '中国', lat: 22.5431, lng: 114.0579, timezone: 'Asia/Shanghai' },
  { name: 'Hong Kong', nameZh: '香港', country: 'China', countryZh: '中国', lat: 22.3193, lng: 114.1694, timezone: 'Asia/Hong_Kong' },
  { name: 'Guangzhou', nameZh: '广州', country: 'China', countryZh: '中国', lat: 23.1291, lng: 113.2644, timezone: 'Asia/Shanghai' },
  { name: 'Chengdu', nameZh: '成都', country: 'China', countryZh: '中国', lat: 30.5728, lng: 104.0668, timezone: 'Asia/Shanghai' },
  { name: 'Taipei', nameZh: '台北', country: 'Taiwan', countryZh: '台湾', lat: 25.0330, lng: 121.5654, timezone: 'Asia/Taipei' },

  // 日本/韩国
  { name: 'Tokyo', nameZh: '东京', country: 'Japan', countryZh: '日本', lat: 35.6762, lng: 139.6503, timezone: 'Asia/Tokyo' },
  { name: 'Osaka', nameZh: '大阪', country: 'Japan', countryZh: '日本', lat: 34.6937, lng: 135.5023, timezone: 'Asia/Tokyo' },
  { name: 'Seoul', nameZh: '首尔', country: 'South Korea', countryZh: '韩国', lat: 37.5665, lng: 126.9780, timezone: 'Asia/Seoul' },

  // 东南亚
  { name: 'Singapore', nameZh: '新加坡', country: 'Singapore', countryZh: '新加坡', lat: 1.3521, lng: 103.8198, timezone: 'Asia/Singapore' },
  { name: 'Bangkok', nameZh: '曼谷', country: 'Thailand', countryZh: '泰国', lat: 13.7563, lng: 100.5018, timezone: 'Asia/Bangkok' },
  { name: 'Jakarta', nameZh: '雅加达', country: 'Indonesia', countryZh: '印尼', lat: -6.2088, lng: 106.8456, timezone: 'Asia/Jakarta' },
  { name: 'Ho Chi Minh City', nameZh: '胡志明市', country: 'Vietnam', countryZh: '越南', lat: 10.8231, lng: 106.6297, timezone: 'Asia/Ho_Chi_Minh' },

  // 印度
  { name: 'Mumbai', nameZh: '孟买', country: 'India', countryZh: '印度', lat: 19.0760, lng: 72.8777, timezone: 'Asia/Kolkata' },
  { name: 'Delhi', nameZh: '德里', country: 'India', countryZh: '印度', lat: 28.7041, lng: 77.1025, timezone: 'Asia/Kolkata' },
  { name: 'Bangalore', nameZh: '班加罗尔', country: 'India', countryZh: '印度', lat: 12.9716, lng: 77.5946, timezone: 'Asia/Kolkata' },

  // 中东
  { name: 'Dubai', nameZh: '迪拜', country: 'UAE', countryZh: '阿联酋', lat: 25.2048, lng: 55.2708, timezone: 'Asia/Dubai' },
  { name: 'Tel Aviv', nameZh: '特拉维夫', country: 'Israel', countryZh: '以色列', lat: 32.0853, lng: 34.7818, timezone: 'Asia/Jerusalem' },

  // 欧洲
  { name: 'London', nameZh: '伦敦', country: 'UK', countryZh: '英国', lat: 51.5074, lng: -0.1278, timezone: 'Europe/London' },
  { name: 'Paris', nameZh: '巴黎', country: 'France', countryZh: '法国', lat: 48.8566, lng: 2.3522, timezone: 'Europe/Paris' },
  { name: 'Berlin', nameZh: '柏林', country: 'Germany', countryZh: '德国', lat: 52.5200, lng: 13.4050, timezone: 'Europe/Berlin' },
  { name: 'Amsterdam', nameZh: '阿姆斯特丹', country: 'Netherlands', countryZh: '荷兰', lat: 52.3676, lng: 4.9041, timezone: 'Europe/Amsterdam' },
  { name: 'Zurich', nameZh: '苏黎世', country: 'Switzerland', countryZh: '瑞士', lat: 47.3769, lng: 8.5417, timezone: 'Europe/Zurich' },
  { name: 'Stockholm', nameZh: '斯德哥尔摩', country: 'Sweden', countryZh: '瑞典', lat: 59.3293, lng: 18.0686, timezone: 'Europe/Stockholm' },
  { name: 'Moscow', nameZh: '莫斯科', country: 'Russia', countryZh: '俄罗斯', lat: 55.7558, lng: 37.6173, timezone: 'Europe/Moscow' },
  { name: 'Warsaw', nameZh: '华沙', country: 'Poland', countryZh: '波兰', lat: 52.2297, lng: 21.0122, timezone: 'Europe/Warsaw' },
  { name: 'Madrid', nameZh: '马德里', country: 'Spain', countryZh: '西班牙', lat: 40.4168, lng: -3.7038, timezone: 'Europe/Madrid' },
  { name: 'Rome', nameZh: '罗马', country: 'Italy', countryZh: '意大利', lat: 41.9028, lng: 12.4964, timezone: 'Europe/Rome' },

  // 非洲
  { name: 'Cairo', nameZh: '开罗', country: 'Egypt', countryZh: '埃及', lat: 30.0444, lng: 31.2357, timezone: 'Africa/Cairo' },
  { name: 'Nairobi', nameZh: '内罗毕', country: 'Kenya', countryZh: '肯尼亚', lat: -1.2921, lng: 36.8219, timezone: 'Africa/Nairobi' },
  { name: 'Johannesburg', nameZh: '约翰内斯堡', country: 'South Africa', countryZh: '南非', lat: -26.2041, lng: 28.0473, timezone: 'Africa/Johannesburg' },

  // 北美
  { name: 'New York', nameZh: '纽约', country: 'USA', countryZh: '美国', lat: 40.7128, lng: -74.0060, timezone: 'America/New_York' },
  { name: 'San Francisco', nameZh: '旧金山', country: 'USA', countryZh: '美国', lat: 37.7749, lng: -122.4194, timezone: 'America/Los_Angeles' },
  { name: 'Los Angeles', nameZh: '洛杉矶', country: 'USA', countryZh: '美国', lat: 34.0522, lng: -118.2437, timezone: 'America/Los_Angeles' },
  { name: 'Seattle', nameZh: '西雅图', country: 'USA', countryZh: '美国', lat: 47.6062, lng: -122.3321, timezone: 'America/Los_Angeles' },
  { name: 'Chicago', nameZh: '芝加哥', country: 'USA', countryZh: '美国', lat: 41.8781, lng: -87.6298, timezone: 'America/Chicago' },
  { name: 'Boston', nameZh: '波士顿', country: 'USA', countryZh: '美国', lat: 42.3601, lng: -71.0589, timezone: 'America/New_York' },
  { name: 'Austin', nameZh: '奥斯汀', country: 'USA', countryZh: '美国', lat: 30.2672, lng: -97.7431, timezone: 'America/Chicago' },
  { name: 'Denver', nameZh: '丹佛', country: 'USA', countryZh: '美国', lat: 39.7392, lng: -104.9903, timezone: 'America/Denver' },
  { name: 'Toronto', nameZh: '多伦多', country: 'Canada', countryZh: '加拿大', lat: 43.6532, lng: -79.3832, timezone: 'America/Toronto' },
  { name: 'Vancouver', nameZh: '温哥华', country: 'Canada', countryZh: '加拿大', lat: 49.2827, lng: -123.1207, timezone: 'America/Vancouver' },
  { name: 'Montreal', nameZh: '蒙特利尔', country: 'Canada', countryZh: '加拿大', lat: 45.5017, lng: -73.5673, timezone: 'America/Montreal' },

  // 南美
  { name: 'Sao Paulo', nameZh: '圣保罗', country: 'Brazil', countryZh: '巴西', lat: -23.5505, lng: -46.6333, timezone: 'America/Sao_Paulo' },
  { name: 'Buenos Aires', nameZh: '布宜诺斯艾利斯', country: 'Argentina', countryZh: '阿根廷', lat: -34.6037, lng: -58.3816, timezone: 'America/Buenos_Aires' },
  { name: 'Mexico City', nameZh: '墨西哥城', country: 'Mexico', countryZh: '墨西哥', lat: 19.4326, lng: -99.1332, timezone: 'America/Mexico_City' },

  // 大洋洲
  { name: 'Sydney', nameZh: '悉尼', country: 'Australia', countryZh: '澳大利亚', lat: -33.8688, lng: 151.2093, timezone: 'Australia/Sydney' },
  { name: 'Melbourne', nameZh: '墨尔本', country: 'Australia', countryZh: '澳大利亚', lat: -37.8136, lng: 144.9631, timezone: 'Australia/Melbourne' },
  { name: 'Auckland', nameZh: '奥克兰', country: 'New Zealand', countryZh: '新西兰', lat: -36.8509, lng: 174.7645, timezone: 'Pacific/Auckland' },
];

// 示例同事数据
export const sampleColleagues: Colleague[] = [
  { id: '1', name: '李明', city: 'Beijing', timezone: 'Asia/Shanghai', workHours: { start: '10:00', end: '19:00' }, team: 'Engineering' },
  { id: '2', name: '王芳', city: 'Beijing', timezone: 'Asia/Shanghai', workHours: { start: '09:00', end: '18:00' }, team: 'Product' },
  { id: '3', name: '张伟', city: 'Beijing', timezone: 'Asia/Shanghai', workHours: { start: '10:00', end: '19:00' }, team: 'Design' },
  { id: '4', name: 'Maya Chen', city: 'New York', timezone: 'America/New_York', workHours: { start: '09:00', end: '18:00' }, team: 'Product' },
  { id: '5', name: 'Alex Johnson', city: 'New York', timezone: 'America/New_York', workHours: { start: '10:00', end: '19:00' }, team: 'Engineering' },
  { id: '6', name: 'James Wilson', city: 'London', timezone: 'Europe/London', workHours: { start: '09:00', end: '18:00' }, team: 'Design' },
  { id: '7', name: 'Emma Brown', city: 'London', timezone: 'Europe/London', workHours: { start: '09:00', end: '17:30' }, team: 'Product' },
  { id: '8', name: '佐藤太郎', city: 'Tokyo', timezone: 'Asia/Tokyo', workHours: { start: '09:00', end: '18:00' }, team: 'Engineering' },
  { id: '9', name: 'Kim Soo-yeon', city: 'Seoul', timezone: 'Asia/Seoul', workHours: { start: '09:00', end: '18:00' }, team: 'Design' },
  { id: '10', name: 'Sarah Miller', city: 'San Francisco', timezone: 'America/Los_Angeles', workHours: { start: '09:00', end: '18:00' }, team: 'Engineering' },
  { id: '11', name: 'Michael Davis', city: 'Seattle', timezone: 'America/Los_Angeles', workHours: { start: '08:00', end: '17:00' }, team: 'Product' },
  { id: '12', name: 'Nina Patel', city: 'Singapore', timezone: 'Asia/Singapore', workHours: { start: '09:00', end: '18:00' }, team: 'Engineering' },
  { id: '13', name: 'Oliver Smith', city: 'Sydney', timezone: 'Australia/Sydney', workHours: { start: '09:00', end: '17:30' }, team: 'Design' },
  { id: '14', name: 'Priya Sharma', city: 'Mumbai', timezone: 'Asia/Kolkata', workHours: { start: '10:00', end: '19:00' }, team: 'Product' },
  { id: '15', name: 'Lucas Brown', city: 'Berlin', timezone: 'Europe/Berlin', workHours: { start: '09:00', end: '18:00' }, team: 'Engineering' },
];

// 城市查找
export function findCity(name: string): City | undefined {
  return cities.find(c => c.name === name || c.nameZh === name);
}

// 获取有同事的城市
export function getCitiesWithColleagues(colleagues: Colleague[]): Map<string, Colleague[]> {
  const map = new Map<string, Colleague[]>();
  for (const c of colleagues) {
    const existing = map.get(c.city) || [];
    existing.push(c);
    map.set(c.city, existing);
  }
  return map;
}