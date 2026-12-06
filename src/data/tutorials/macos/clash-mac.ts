import { SoftwareTool } from '../../../types/tutorial';

export const clashMac: SoftwareTool = {
  id: 'clash-mac',
  name: 'Clash',
  shortName: 'Clash',
  system: 'macos',
  category: 'apple',
  tagline: 'ProjectClash 的 macOS 规则代理客户端与菜单栏控制',
  description: '本文介绍 ProjectClash 的 Apple 客户端 Clash，使用 ProjectClash Clash Core（商店说明基于 mihomo），不是 ClashX、Clash for Windows 或旧 Clash 内核本身。官网提供 Mac App Store 入口，源码仓库公开客户端、扩展和构建说明。',
  iconName: 'Zap',
  badgeText: '规则分流代理',
  updatedAt: '2026-12-07',
  isOpenSource: true,
  license: 'GPL-3.0（客户端仓库；依赖许可分别适用）',
  price: '美国商店页面显示免费；以 macOS 购买页为准',
  releasedAt: '2026-08-20',
  latestVersion: 'macOS 商店版本未独立确认；源码 README 对应产品构建 1.0.15',
  updatePath: 'src/data/tutorials/macos/clash-mac.ts',
  officialSite: 'https://clash.md/platforms/macos',
  githubRepo: 'https://github.com/ProjectClash/Clash-Client',
  appStoreUrl: 'https://apps.apple.com/app/id6794257189?platform=mac',
  specs: {
    compatibility: 'macOS 13.0 或更高；桌面小组件要求 macOS 14.0+',
    architecture: 'Intel / Apple Silicon（源码提供 macOS 双架构核心切片）',
    coreEngine: 'ProjectClash Clash Core（基于 mihomo）+ NetworkExtension',
    // 主要协议来源：https://clash.md/core
    protocols: ['Shadowsocks', 'ShadowsocksR', 'VMess', 'VLESS（含 REALITY）', 'Trojan', 'Snell', 'Hysteria', 'Hysteria 2', 'TUIC', 'WireGuard', 'AnyTLS', 'HTTP(S)', 'SOCKS5', 'SSH'],
    trafficHandling: 'Apple NE Packet Tunnel；支持菜单栏控制与配置规则分流',
  },
  tutorial: {
    overview: '使用 ProjectClash 的 Clash Mac 客户端，导入配置并通过 VPN 连接。请从 [Mac 官方页](https://clash.md/platforms/macos) 安装，不要与 ClashX 等同名客户端混用教程。',
    prerequisites: ['macOS 13 或更高版本；可使用对应商店的 Apple 账户', '可信 Clash / mihomo YAML 配置或配置 URL；自行提供节点'],
    steps: [
      { stepNumber: 1, title: '安装并打开 Clash', description: '打开 Mac 官方页，进入 Mac App Store 安装。核对应用 ID 6794257189 和销售方 OmniWide Media Limited，安装完成后打开应用。' },
      { stepNumber: 2, title: '导入并选中配置', description: '在侧栏打开「配置」，选择「添加配置」，填写服务商提供的配置 URL 或导入 YAML 文件。保存后选中配置，确认没有解析错误。', pencilTip: '推荐使用多数机场都支持的一键添加订阅，或者扫描二维码添加订阅的方式。机场往往也会提供比较详细的教程。订阅链接包含凭证，不要公开分享。' },
      { stepNumber: 3, title: '选择节点', description: '在「代理」或「节点」中找到负责代理流量的策略组，测试延迟并选择可用节点。初次使用保留「规则」模式，流量按配置规则分流。' },
      { stepNumber: 4, title: '开启 VPN 连接', description: '回到「首页」开启连接，首次按 macOS 提示允许添加 VPN 配置，等待连接成功。此客户端使用 VPN 隧道，不需要另找系统代理或额外 TUN 开关。' },
      { stepNumber: 5, title: '验证访问并断开', description: '打开浏览器访问需要代理的网站，并确认常用网站仍能打开；失败时换节点或查看连接日志。用完后在「首页」断开连接，确认 VPN 已停止，再检查普通上网是否正常。' },
    ],
    advancedRules: [
      '运行模式与规则分流：日常保留「Rule（规则）」模式；需要按应用或进程分流时，参考 [Mac 使用指南](https://clash.md/guide/macos) 配置进程名或路径规则，修改前先备份配置。',
      '菜单栏快捷控制：连接后可在系统顶部菜单栏查看当前状态、切换节点或切换规则/全局模式，无需反复打开主窗口。',
      '配置更新与切换：在侧栏「Profiles（配置）」中更新订阅或切换多份配置；切换或更新后请核对策略组选中的线路是否正确。',
    ],
    faq: [
      { question: '已连接却打不开网站？', answer: '先换一个可用节点，确认选中了正确配置，再查看连接日志。VPN 已连接不代表节点一定可用。' },
      { question: '规则模式下某个应用走错路线？', answer: '检查该连接匹配的规则和策略组；Rule 按配置执行，不会自动保证所有国内网站都直连。' },
      { question: '为什么没有单独的系统代理开关？', answer: '该客户端使用 Apple NE Packet Tunnel 系统级 VPN 隧道接管流量，无需额外桌面式系统代理或 TUN 开关；若特定请求异常请检查配置规则。' },
    ],
  },
  changelog: [],
};
