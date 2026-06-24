import { useState, useRef, useEffect } from 'react';
import type { Colleague } from '../types';

interface AddColleaguePanelProps {
  onAdd: (colleague: Colleague) => void;
  onClose: () => void;
}

// 预置城市数据
const defaultCities = [
  { name: 'Beijing', nameZh: '北京', timezone: 'Asia/Shanghai' },
  { name: 'Shanghai', nameZh: '上海', timezone: 'Asia/Shanghai' },
  { name: 'Shenzhen', nameZh: '深圳', timezone: 'Asia/Shanghai' },
  { name: 'Guangzhou', nameZh: '广州', timezone: 'Asia/Shanghai' },
  { name: 'Chengdu', nameZh: '成都', timezone: 'Asia/Shanghai' },
  { name: 'Hangzhou', nameZh: '杭州', timezone: 'Asia/Shanghai' },
  { name: 'Hong Kong', nameZh: '香港', timezone: 'Asia/Hong_Kong' },
  { name: 'Taipei', nameZh: '台北', timezone: 'Asia/Taipei' },
  { name: 'Tokyo', nameZh: '东京', timezone: 'Asia/Tokyo' },
  { name: 'Osaka', nameZh: '大阪', timezone: 'Asia/Tokyo' },
  { name: 'Seoul', nameZh: '首尔', timezone: 'Asia/Seoul' },
  { name: 'Singapore', nameZh: '新加坡', timezone: 'Asia/Singapore' },
  { name: 'Bangkok', nameZh: '曼谷', timezone: 'Asia/Bangkok' },
  { name: 'Mumbai', nameZh: '孟买', timezone: 'Asia/Kolkata' },
  { name: 'Delhi', nameZh: '德里', timezone: 'Asia/Kolkata' },
  { name: 'Dubai', nameZh: '迪拜', timezone: 'Asia/Dubai' },
  { name: 'London', nameZh: '伦敦', timezone: 'Europe/London' },
  { name: 'Paris', nameZh: '巴黎', timezone: 'Europe/Paris' },
  { name: 'Berlin', nameZh: '柏林', timezone: 'Europe/Berlin' },
  { name: 'Amsterdam', nameZh: '阿姆斯特丹', timezone: 'Europe/Amsterdam' },
  { name: 'New York', nameZh: '纽约', timezone: 'America/New_York' },
  { name: 'San Francisco', nameZh: '旧金山', timezone: 'America/Los_Angeles' },
  { name: 'Seattle', nameZh: '西雅图', timezone: 'America/Los_Angeles' },
  { name: 'Chicago', nameZh: '芝加哥', timezone: 'America/Chicago' },
  { name: 'Toronto', nameZh: '多伦多', timezone: 'America/Toronto' },
  { name: 'Sydney', nameZh: '悉尼', timezone: 'Australia/Sydney' },
  { name: 'Melbourne', nameZh: '墨尔本', timezone: 'Australia/Melbourne' },
];

// 时区列表
const timezones = [
  { value: 'Asia/Shanghai', label: '中国标准时间 (UTC+8)' },
  { value: 'Asia/Tokyo', label: '日本标准时间 (UTC+9)' },
  { value: 'Asia/Seoul', label: '韩国标准时间 (UTC+9)' },
  { value: 'Asia/Singapore', label: '新加坡时间 (UTC+8)' },
  { value: 'Asia/Bangkok', label: '印度支那时间 (UTC+7)' },
  { value: 'Asia/Kolkata', label: '印度标准时间 (UTC+5:30)' },
  { value: 'Asia/Dubai', label: '海湾标准时间 (UTC+4)' },
  { value: 'Europe/London', label: '格林尼治时间 (UTC+0/+1)' },
  { value: 'Europe/Paris', label: '中欧时间 (UTC+1/+2)' },
  { value: 'Europe/Berlin', label: '中欧时间 (UTC+1/+2)' },
  { value: 'America/New_York', label: '美国东部时间 (UTC-5/-4)' },
  { value: 'America/Chicago', label: '美国中部时间 (UTC-6/-5)' },
  { value: 'America/Denver', label: '美国山地时间 (UTC-7/-6)' },
  { value: 'America/Los_Angeles', label: '美国太平洋时间 (UTC-8/-7)' },
  { value: 'America/Toronto', label: '加拿大多伦多 (UTC-5/-4)' },
  { value: 'Australia/Sydney', label: '澳大利亚东部时间 (UTC+10/+11)' },
  { value: 'Pacific/Auckland', label: '新西兰时间 (UTC+12/+13)' },
];

// 默认团队
const defaultTeams = ['Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'Operations', 'HR', 'Finance', 'Legal'];

export default function AddColleaguePanel({ onAdd, onClose }: AddColleaguePanelProps) {
  const [name, setName] = useState('');
  const [selectedCity, setSelectedCity] = useState<any>(null);
  const [selectedTeam, setSelectedTeam] = useState('');
  const [workStart, setWorkStart] = useState('09:00');
  const [workEnd, setWorkEnd] = useState('18:00');
  const [teams, setTeams] = useState<string[]>(defaultTeams);
  const [cities, setCities] = useState(defaultCities);

  // 下拉框状态
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [showTeamDropdown, setShowTeamDropdown] = useState(false);
  const [citySearch, setCitySearch] = useState('');
  const [teamSearch, setTeamSearch] = useState('');

  // 自定义城市
  const [showCustomCity, setShowCustomCity] = useState(false);
  const [customCityName, setCustomCityName] = useState('');
  const [customCityNameZh, setCustomCityNameZh] = useState('');
  const [customTimezone, setCustomTimezone] = useState('Asia/Shanghai');

  // Refs for detecting outside clicks
  const cityRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);

  // 点击外部关闭下拉框
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cityRef.current && !cityRef.current.contains(event.target as Node)) {
        setShowCityDropdown(false);
        setShowCustomCity(false);
      }
      if (teamRef.current && !teamRef.current.contains(event.target as Node)) {
        setShowTeamDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 过滤城市
  const filteredCities = cities.filter(c =>
    c.name.toLowerCase().includes(citySearch.toLowerCase()) ||
    c.nameZh.includes(citySearch)
  );

  // 过滤团队
  const filteredTeams = teams.filter(t =>
    t.toLowerCase().includes(teamSearch.toLowerCase())
  );

  const handleSelectCity = (city: any) => {
    setSelectedCity(city);
    setCitySearch('');
    setShowCityDropdown(false);
  };

  const handleSelectTeam = (team: string) => {
    setSelectedTeam(team);
    setTeamSearch('');
    setShowTeamDropdown(false);
  };

  // 清除城市选择
  const handleClearCity = () => {
    setSelectedCity(null);
    setCitySearch('');
  };

  // 清除团队选择
  const handleClearTeam = () => {
    setSelectedTeam('');
    setTeamSearch('');
  };

  // 添加自定义城市
  const handleAddCustomCity = () => {
    if (!customCityName.trim()) {
      alert('请输入城市英文名');
      return;
    }
    const newCity = {
      name: customCityName.trim(),
      nameZh: customCityNameZh.trim() || customCityName.trim(),
      timezone: customTimezone
    };
    setCities([newCity, ...cities]);
    setSelectedCity(newCity);
    setCitySearch('');
    setShowCustomCity(false);
    setShowCityDropdown(false);
    setCustomCityName('');
    setCustomCityNameZh('');
  };

  // 添加自定义团队
  const handleAddCustomTeam = () => {
    const trimmed = teamSearch.trim();
    if (!trimmed) return;
    if (!teams.includes(trimmed)) {
      setTeams([trimmed, ...teams]);
    }
    setSelectedTeam(trimmed);
    setTeamSearch('');
    setShowTeamDropdown(false);
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      alert('请输入同事姓名');
      return;
    }
    if (!selectedCity) {
      alert('请选择城市');
      return;
    }
    if (!selectedTeam) {
      alert('请选择团队');
      return;
    }
    onAdd({
      id: Date.now().toString(),
      name: name.trim(),
      city: selectedCity.name,
      timezone: selectedCity.timezone,
      workHours: { start: workStart, end: workEnd },
      team: selectedTeam
    });
  };

  return (
    <div style={{
      position: 'absolute',
      top: 16,
      left: 16,
      width: 450,
      maxHeight: '90vh',
      overflow: 'auto',
      background: '#2a2a42',
      borderRadius: 16,
      boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
      border: '2px solid #22c55e',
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
        <span style={{ fontSize: 18, fontWeight: 600 }}>➕ 添加同事</span>
        <button onClick={onClose} style={{
          width: 32, height: 32, borderRadius: 8, background: '#ef4444', border: 'none', color: '#fff', cursor: 'pointer', fontSize: 16
        }}>✕</button>
      </div>

      <div style={{ padding: 16 }}>
        {/* 姓名 */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 14, color: '#94a3b8', marginBottom: 8 }}>姓名 *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="输入同事姓名"
            style={{
              width: '100%', padding: '10px 12px', background: '#1a1a2e', border: '1px solid #3d3d5c',
              borderRadius: 8, color: '#fff', fontSize: 14, boxSizing: 'border-box'
            }}
          />
        </div>

        {/* 城市选择 */}
        <div ref={cityRef} style={{ marginBottom: 16, position: 'relative' }}>
          <label style={{ display: 'block', fontSize: 14, color: '#94a3b8', marginBottom: 8 }}>城市 *</label>

          {selectedCity && !showCityDropdown && !showCustomCity ? (
            // 已选择城市 - 显示选中状态，可重新选择
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 12px',
              background: '#3b82f6',
              borderRadius: 8,
              justifyContent: 'space-between'
            }}>
              <div>
                <span style={{ fontWeight: 500 }}>{selectedCity.nameZh}</span>
                <span style={{ color: '#94a3b8', marginLeft: 8, fontSize: 12 }}>{selectedCity.timezone}</span>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button
                  onClick={() => { setShowCityDropdown(true); }}
                  style={{
                    padding: '4px 8px',
                    background: '#1a1a2e',
                    border: 'none',
                    borderRadius: 4,
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: 12
                  }}
                >
                  更换
                </button>
                <button
                  onClick={handleClearCity}
                  style={{
                    padding: '4px 8px',
                    background: '#ef4444',
                    border: 'none',
                    borderRadius: 4,
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: 12
                  }}
                >
                  ✕
                </button>
              </div>
            </div>
          ) : showCustomCity ? (
            // 自定义城市表单
            <div style={{ background: '#1a1a2e', borderRadius: 8, padding: 12 }}>
              <div style={{ marginBottom: 8, fontWeight: 500 }}>添加新城市</div>

              <input
                type="text"
                value={customCityName}
                onChange={(e) => setCustomCityName(e.target.value)}
                placeholder="城市英文名 (如: Shenzhen)"
                style={{
                  width: '100%', padding: '8px 10px', background: '#2a2a42', border: '1px solid #3d3d5c',
                  borderRadius: 6, color: '#fff', fontSize: 13, marginBottom: 8, boxSizing: 'border-box'
                }}
              />

              <input
                type="text"
                value={customCityNameZh}
                onChange={(e) => setCustomCityNameZh(e.target.value)}
                placeholder="城市中文名 (如: 深圳)"
                style={{
                  width: '100%', padding: '8px 10px', background: '#2a2a42', border: '1px solid #3d3d5c',
                  borderRadius: 6, color: '#fff', fontSize: 13, marginBottom: 8, boxSizing: 'border-box'
                }}
              />

              <select
                value={customTimezone}
                onChange={(e) => setCustomTimezone(e.target.value)}
                style={{
                  width: '100%', padding: '8px 10px', background: '#2a2a42', border: '1px solid #3d3d5c',
                  borderRadius: 6, color: '#fff', fontSize: 13, marginBottom: 12
                }}
              >
                {timezones.map(tz => (
                  <option key={tz.value} value={tz.value}>{tz.label}</option>
                ))}
              </select>

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => { setShowCustomCity(false); setShowCityDropdown(true); }}
                  style={{
                    flex: 1, padding: '8px', background: '#3d3d5c', border: 'none',
                    borderRadius: 6, color: '#fff', cursor: 'pointer', fontSize: 13
                  }}
                >
                  取消
                </button>
                <button
                  onClick={handleAddCustomCity}
                  style={{
                    flex: 1, padding: '8px', background: '#22c55e', border: 'none',
                    borderRadius: 6, color: '#000', cursor: 'pointer', fontSize: 13, fontWeight: 500
                  }}
                >
                  添加
                </button>
              </div>
            </div>
          ) : (
            // 城市搜索下拉
            <>
              <input
                type="text"
                value={citySearch}
                onChange={(e) => setCitySearch(e.target.value)}
                onFocus={() => setShowCityDropdown(true)}
                placeholder="搜索城市（中英文）"
                style={{
                  width: '100%', padding: '10px 12px', background: '#1a1a2e', border: '1px solid #3d3d5c',
                  borderRadius: 8, color: '#fff', fontSize: 14, boxSizing: 'border-box'
                }}
              />
              {showCityDropdown && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  maxHeight: 220,
                  overflow: 'auto',
                  background: '#1a1a2e',
                  border: '1px solid #3d3d5c',
                  borderRadius: 8,
                  marginTop: 4,
                  zIndex: 100
                }}>
                  {/* 添加自定义城市按钮 */}
                  <div
                    onClick={() => { setShowCustomCity(true); setShowCityDropdown(false); }}
                    style={{
                      padding: '10px 12px',
                      cursor: 'pointer',
                      background: '#22c55e',
                      color: '#000',
                      fontWeight: 500
                    }}
                  >
                    ➕ 添加新城市...
                  </div>

                  {filteredCities.slice(0, 15).map(c => (
                    <div
                      key={c.name}
                      onClick={() => handleSelectCity(c)}
                      style={{
                        padding: '10px 12px',
                        cursor: 'pointer',
                        borderBottom: '1px solid #3d3d5c',
                        background: 'transparent'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#252542'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      {c.nameZh} ({c.name}) <span style={{ color: '#64748b', fontSize: 12 }}>{c.timezone}</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* 团队选择 */}
        <div ref={teamRef} style={{ marginBottom: 16, position: 'relative' }}>
          <label style={{ display: 'block', fontSize: 14, color: '#94a3b8', marginBottom: 8 }}>团队 *</label>

          {selectedTeam && !showTeamDropdown ? (
            // 已选择团队
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 12px',
              background: '#3b82f6',
              borderRadius: 8,
              justifyContent: 'space-between'
            }}>
              <span style={{ fontWeight: 500 }}>{selectedTeam}</span>
              <div style={{ display: 'flex', gap: 4 }}>
                <button
                  onClick={() => { setShowTeamDropdown(true); setTeamSearch(''); }}
                  style={{
                    padding: '4px 8px',
                    background: '#1a1a2e',
                    border: 'none',
                    borderRadius: 4,
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: 12
                  }}
                >
                  更换
                </button>
                <button
                  onClick={handleClearTeam}
                  style={{
                    padding: '4px 8px',
                    background: '#ef4444',
                    border: 'none',
                    borderRadius: 4,
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: 12
                  }}
                >
                  ✕
                </button>
              </div>
            </div>
          ) : (
            <>
              <input
                type="text"
                value={teamSearch}
                onChange={(e) => setTeamSearch(e.target.value)}
                onFocus={() => setShowTeamDropdown(true)}
                placeholder="搜索或输入新团队"
                style={{
                  width: '100%', padding: '10px 12px', background: '#1a1a2e', border: '1px solid #3d3d5c',
                  borderRadius: 8, color: '#fff', fontSize: 14, boxSizing: 'border-box'
                }}
              />
              {showTeamDropdown && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  maxHeight: 180,
                  overflow: 'auto',
                  background: '#1a1a2e',
                  border: '1px solid #3d3d5c',
                  borderRadius: 8,
                  marginTop: 4,
                  zIndex: 100
                }}>
                  {/* 添加新团队 */}
                  {teamSearch.trim() && !teams.includes(teamSearch.trim()) && (
                    <div
                      onClick={handleAddCustomTeam}
                      style={{
                        padding: '10px 12px',
                        cursor: 'pointer',
                        background: '#22c55e',
                        color: '#000',
                        fontWeight: 500
                      }}
                    >
                      ➕ 添加新团队: "{teamSearch.trim()}"
                    </div>
                  )}

                  {filteredTeams.map(t => (
                    <div
                      key={t}
                      onClick={() => handleSelectTeam(t)}
                      style={{
                        padding: '10px 12px',
                        cursor: 'pointer',
                        borderBottom: '1px solid #3d3d5c',
                        background: 'transparent'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#252542'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      {t}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* 工作时段 */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 14, color: '#94a3b8', marginBottom: 8 }}>工作时段</label>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="time" value={workStart} onChange={(e) => setWorkStart(e.target.value)}
              style={{ flex: 1, padding: '10px 12px', background: '#1a1a2e', border: '1px solid #3d3d5c', borderRadius: 8, color: '#fff' }} />
            <span style={{ color: '#64748b' }}>至</span>
            <input type="time" value={workEnd} onChange={(e) => setWorkEnd(e.target.value)}
              style={{ flex: 1, padding: '10px 12px', background: '#1a1a2e', border: '1px solid #3d3d5c', borderRadius: 8, color: '#fff' }} />
          </div>
        </div>

        {/* 按钮 */}
        <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
          <button onClick={onClose}
            style={{ flex: 1, padding: '12px', background: '#1a1a2e', border: 'none', borderRadius: 8, color: '#94a3b8', fontSize: 14, cursor: 'pointer' }}>
            取消
          </button>
          <button onClick={handleSubmit}
            style={{ flex: 1, padding: '12px', background: '#22c55e', border: 'none', borderRadius: 8, color: '#000', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
            添加
          </button>
        </div>
      </div>
    </div>
  );
}