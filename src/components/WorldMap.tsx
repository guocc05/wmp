import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { feature } from 'topojson-client';
import { formatTime, getStatus } from '../utils/timezone';
import type { Colleague } from '../types';

interface WorldMapProps {
  colleagues: Colleague[];
  referenceTime: Date;
  selectedCity: string | null;
  onCitySelect: (cityName: string | null) => void;
}

// 城市坐标映射
const cityCoords: Record<string, { nameZh: string; lat: number; lng: number; timezone: string }> = {
  'Beijing': { nameZh: '北京', lat: 39.9042, lng: 116.4074, timezone: 'Asia/Shanghai' },
  'Shanghai': { nameZh: '上海', lat: 31.2304, lng: 121.4737, timezone: 'Asia/Shanghai' },
  'Shenzhen': { nameZh: '深圳', lat: 22.5431, lng: 114.0579, timezone: 'Asia/Shanghai' },
  'Guangzhou': { nameZh: '广州', lat: 23.1291, lng: 113.2644, timezone: 'Asia/Shanghai' },
  'Chengdu': { nameZh: '成都', lat: 30.5728, lng: 104.0668, timezone: 'Asia/Shanghai' },
  'Hangzhou': { nameZh: '杭州', lat: 30.2741, lng: 120.1551, timezone: 'Asia/Shanghai' },
  'Hong Kong': { nameZh: '香港', lat: 22.3193, lng: 114.1694, timezone: 'Asia/Hong_Kong' },
  'Taipei': { nameZh: '台北', lat: 25.0330, lng: 121.5654, timezone: 'Asia/Taipei' },
  'Tokyo': { nameZh: '东京', lat: 35.6762, lng: 139.6503, timezone: 'Asia/Tokyo' },
  'Osaka': { nameZh: '大阪', lat: 34.6937, lng: 135.5023, timezone: 'Asia/Tokyo' },
  'Seoul': { nameZh: '首尔', lat: 37.5665, lng: 126.9780, timezone: 'Asia/Seoul' },
  'Singapore': { nameZh: '新加坡', lat: 1.3521, lng: 103.8198, timezone: 'Asia/Singapore' },
  'Bangkok': { nameZh: '曼谷', lat: 13.7563, lng: 100.5018, timezone: 'Asia/Bangkok' },
  'Mumbai': { nameZh: '孟买', lat: 19.0760, lng: 72.8777, timezone: 'Asia/Kolkata' },
  'Delhi': { nameZh: '德里', lat: 28.7041, lng: 77.1025, timezone: 'Asia/Kolkata' },
  'Dubai': { nameZh: '迪拜', lat: 25.2048, lng: 55.2708, timezone: 'Asia/Dubai' },
  'London': { nameZh: '伦敦', lat: 51.5074, lng: -0.1278, timezone: 'Europe/London' },
  'Paris': { nameZh: '巴黎', lat: 48.8566, lng: 2.3522, timezone: 'Europe/Paris' },
  'Berlin': { nameZh: '柏林', lat: 52.5200, lng: 13.4050, timezone: 'Europe/Berlin' },
  'Amsterdam': { nameZh: '阿姆斯特丹', lat: 52.3676, lng: 4.9041, timezone: 'Europe/Amsterdam' },
  'New York': { nameZh: '纽约', lat: 40.7128, lng: -74.0060, timezone: 'America/New_York' },
  'San Francisco': { nameZh: '旧金山', lat: 37.7749, lng: -122.4194, timezone: 'America/Los_Angeles' },
  'Los Angeles': { nameZh: '洛杉矶', lat: 34.0522, lng: -118.2437, timezone: 'America/Los_Angeles' },
  'Seattle': { nameZh: '西雅图', lat: 47.6062, lng: -122.3321, timezone: 'America/Los_Angeles' },
  'Chicago': { nameZh: '芝加哥', lat: 41.8781, lng: -87.6298, timezone: 'America/Chicago' },
  'Toronto': { nameZh: '多伦多', lat: 43.6532, lng: -79.3832, timezone: 'America/Toronto' },
  'Sydney': { nameZh: '悉尼', lat: -33.8688, lng: 151.2093, timezone: 'Australia/Sydney' },
  'Melbourne': { nameZh: '墨尔本', lat: -37.8136, lng: 144.9631, timezone: 'Australia/Melbourne' },
};

export default function WorldMap({ colleagues, referenceTime, selectedCity, onCitySelect }: WorldMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [worldData, setWorldData] = useState<any>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  // 加载地图数据
  useEffect(() => {
    fetch('/data/world-110m.json')
      .then(res => {
        if (!res.ok) throw new Error('Map data not found');
        return res.json();
      })
      .then(data => setWorldData(data))
      .catch(err => {
        console.error('Failed to load map data:', err);
        setMapError('无法加载地图数据，请确保 public/data/world-110m.json 文件存在');
      });
  }, []);

  // 监听容器尺寸
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateSize = () => {
      setDimensions({ width: container.clientWidth, height: container.clientHeight });
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // 渲染地图
  useEffect(() => {
    if (!svgRef.current || !worldData || dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const { width, height } = dimensions;

    // 创建投影
    const projection = d3.geoNaturalEarth1()
      .scale(Math.min(width, height) / 4.5)
      .translate([width / 2, height / 2]);

    const pathGenerator = d3.geoPath().projection(projection as any);

    // 背景渐变
    const defs = svg.append('defs');

    const bgGradient = defs.append('linearGradient')
      .attr('id', 'bg-gradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    bgGradient.append('stop').attr('offset', '0%').attr('stop-color', '#0a0a12');
    bgGradient.append('stop').attr('offset', '100%').attr('stop-color', '#12121e');

    // 背景
    svg.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', 'url(#bg-gradient)');

    // 转换 TopoJSON
    const countries = feature(worldData as any, worldData.objects.countries as any) as any;

    // 绘制陆地
    svg.append('g')
      .selectAll('path')
      .data(countries.features)
      .enter()
      .append('path')
      .attr('d', pathGenerator as any)
      .attr('fill', '#2a2a42')
      .attr('stroke', '#3d3d5c')
      .attr('stroke-width', 0.5);

    // 按城市分组同事
    const cityMap = new Map<string, Colleague[]>();
    colleagues.forEach(c => {
      const existing = cityMap.get(c.city) || [];
      existing.push(c);
      cityMap.set(c.city, existing);
    });

    // 绘制城市标记
    cityMap.forEach((cityColleagues, cityName) => {
      const coords = cityCoords[cityName];
      if (!coords) return;

      const firstColleague = cityColleagues[0];
      // 使用统一的时区工具获取状态
      const status = getStatus(coords.timezone, firstColleague.workHours, referenceTime);
      // 使用统一的时区工具格式化时间
      const localTime = formatTime(coords.timezone, referenceTime);

      const projected = projection([coords.lng, coords.lat]);
      if (!projected) return;

      const [x, y] = projected;
      const isHovered = hoveredCity === cityName;
      const isSelected = selectedCity === cityName;

      // 城市组
      const cityGroup = svg.append('g')
        .attr('transform', `translate(${x}, ${y})`)
        .style('cursor', 'pointer');

      cityGroup.on('mouseenter', () => setHoveredCity(cityName));
      cityGroup.on('mouseleave', () => setHoveredCity(null));
      cityGroup.on('click', (event: MouseEvent) => {
        event.stopPropagation();
        onCitySelect(isSelected ? null : cityName);
      });

      // 脉冲效果
      if (status.type === 'working') {
        cityGroup.append('circle')
          .attr('r', 16)
          .attr('fill', 'none')
          .attr('stroke', status.color)
          .attr('stroke-width', 1)
          .attr('opacity', 0.3)
          .attr('class', 'city-marker-pulse');
      }

      // 外圈
      cityGroup.append('circle')
        .attr('r', isHovered || isSelected ? 10 : 8)
        .attr('fill', status.color)
        .attr('opacity', 0.2);

      // 内圈
      cityGroup.append('circle')
        .attr('r', isHovered || isSelected ? 6 : 5)
        .attr('fill', status.color)
        .attr('stroke', '#fff')
        .attr('stroke-width', 2);

      // 标签
      if (isHovered || isSelected) {
        const labelGroup = cityGroup.append('g').attr('transform', 'translate(0, -20)');

        labelGroup.append('rect')
          .attr('x', -50)
          .attr('y', -10)
          .attr('width', 100)
          .attr('height', 20)
          .attr('rx', 4)
          .attr('fill', '#1e1e32')
          .attr('stroke', status.color);

        labelGroup.append('text')
          .attr('text-anchor', 'middle')
          .attr('dy', 4)
          .attr('fill', '#fff')
          .attr('font-size', 12)
          .text(`${coords.nameZh} ${localTime}`);
      }
    });

    // 点击空白取消选择
    svg.on('click', () => onCitySelect(null));

  }, [worldData, dimensions, colleagues, referenceTime, hoveredCity, selectedCity, onCitySelect]);

  // 获取选中城市信息
  const selectedInfo = selectedCity ? cityCoords[selectedCity] : null;
  const selectedColleagues = selectedCity ? colleagues.filter(c => c.city === selectedCity) : [];

  // 状态图例配置
  const statusLegend = [
    { icon: '💼', label: '工作中', color: '#22c55e' },
    { icon: '🏠', label: '下班', color: '#3b82f6' },
    { icon: '😴', label: '睡眠中', color: '#6b7280' },
    { icon: '🍱', label: '午休', color: '#f59e0b' },
    { icon: '🎉', label: '周末', color: '#8b5cf6' },
  ];

  return (
    <div ref={containerRef} className="w-full h-full relative">
      {/* 错误提示 */}
      {mapError && (
        <div className="absolute inset-0 flex items-center justify-center text-red-400 text-center px-8">
          <div>
            <p className="text-lg mb-2">{mapError}</p>
            <p className="text-sm text-gray-400">请下载地图数据文件并放置到 public/data 目录</p>
          </div>
        </div>
      )}

      {/* 地图 SVG */}
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        className="absolute inset-0"
      />

      {/* 状态图例 */}
      <div className="absolute bottom-4 left-4 bg-[#1e1e32]/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-[#3d3d5c]">
        <div className="text-xs text-gray-400 mb-1.5">状态说明</div>
        <div className="flex items-center gap-3">
          {statusLegend.map(item => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-gray-300">
                {item.icon} {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 城市详情卡片 */}
      {selectedCity && selectedInfo && (
        <div className="absolute top-4 right-4 w-72 bg-[#1e1e32] rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.5)] border border-[#3d3d5c] overflow-hidden animate-[panel-slide_0.25s_ease-out]">
          <div className="p-4 border-b border-[#3d3d5c]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">🏙️</span>
                <span className="text-lg font-semibold">{selectedInfo.nameZh}</span>
              </div>
              <button
                onClick={() => onCitySelect(null)}
                className="w-6 h-6 rounded flex items-center justify-center hover:bg-[#252542] transition-colors text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="text-sm text-gray-400 mt-1">{selectedInfo.timezone}</div>
          </div>

          <div className="p-4 border-b border-[#3d3d5c]">
            <div className="text-4xl font-bold">{formatTime(selectedInfo.timezone, referenceTime)}</div>
            <div className="text-sm text-gray-400 mt-1">
              {new Date(referenceTime).toLocaleDateString('zh-CN', { weekday: 'short', month: 'numeric', day: 'numeric' })}
            </div>
          </div>

          {selectedColleagues.length > 0 && (
            <div className="p-4">
              <div className="text-sm text-gray-400 mb-2">同事 ({selectedColleagues.length})</div>
              <div className="space-y-2">
                {selectedColleagues.map(c => {
                  const status = getStatus(selectedInfo.timezone, c.workHours, referenceTime);
                  return (
                    <div key={c.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#252542] flex items-center justify-center text-xs">
                          {c.name.charAt(0)}
                        </div>
                        <span className="text-sm">{c.name}</span>
                      </div>
                      <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: `${status.color}20`, color: status.color }}>
                        {status.icon} {status.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}