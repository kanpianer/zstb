import { SoftwareTool } from '../../../types/tutorial';

export const hiddify: SoftwareTool = {
  id: 'hiddify',
  name: 'Hiddify',
  shortName: 'Hiddify',
  system: 'ios',
  category: 'apple',
  tagline: '开源跨平台代理客户端，导入多种订阅在 iPhone 上连接 VPN',
  description: 'Hiddify 是基于 sing-box 与 Xray 特性的免费开源无广告代理客户端，支持多种订阅格式与协议，使用前需自行准备服务方提供的订阅或节点。',
  iconName: 'Shield',
  badgeText: '多格式开源代理',
  updatedAt: '2026-12-07',
  isOpenSource: true,
  license: 'GPL-3.0（附 Hiddify 扩展条款，含非商用及名称/界面限制，见 LICENSE.md）',
  price: '美国 App Store：免费（2026-12-07 核查）',
  releasedAt: '2024-10-31',
  latestVersion: '5.9.15（美国商店 API；2026-11-25 发布）',
  updatePath: 'src/data/tutorials/ios/hiddify.ts',
  officialSite: 'https://hiddify.com',
  githubRepo: 'https://github.com/hiddify/hiddify-app',
  appStoreUrl: 'https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532',
  specs: {
    compatibility: 'iOS 15.5 / iPadOS 15.5 或更高；本页仅介绍 iOS',
    architecture: 'iPhone / iPad（Flutter；以商店兼容设备列表为准）',
    coreEngine: 'sing-box（集成 Xray-core 特性）',
    // 主要协议来源：https://github.com/hiddify/hiddify-app/blob/main/README.md 与 App Store 页面
    protocols: [
      'Shadowsocks',
      'VMess',
      'VLESS（含 REALITY）',
      'Trojan',
      'Hysteria',
      'Hysteria 2',
      'TUIC',
      'WireGuard',
      'AmneziaWG',
      'SSH',
      'AnyTLS',
      'ShadowTLS',
      'NaïveProxy',
      'Mieru',
      'XHTTP',
    ],
    trafficHandling: 'Apple NetworkExtension / VPN（可选整机 VPN 或本地代理模式）',
  },
  tutorial: {
    overview: 'Hiddify 可以导入多种格式的订阅或单节点配置，支持自动测速选路与手动切换节点。更多说明见 [官方网站](https://hiddify.com) 与 [官方使用指南](https://hiddify.com/app/How-to-use-Hiddify-app/)。',
    prerequisites: [
      'iOS / iPadOS 15.5+ 与可下载应用的本人 Apple 账户（部分地区商店未上架）',
      '服务方提供的订阅链接（支持 sing-box、V2Ray、Clash / Clash Meta 等格式）或个人配置；应用不附带可用节点',
      '订阅链接包含账号凭据，请勿公开或交给不可信的在线转换网站',
    ],
    steps: [
      {
        stepNumber: 1,
        title: '安装 Hiddify',
        description: '通过 [App Store 页面](https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532) 安装「Hiddify Proxy & VPN」，核对应用 ID 6596777532 与销售方 Holistic Resilience。若当前地区商店搜不到，需使用已上架地区的本人 Apple 账户，不使用不可信共享账号。',
      },
      {
        stepNumber: 2,
        title: '添加订阅配置',
        description: '复制服务方提供的订阅链接后打开 Hiddify，在首页点击顶部「+」按钮打开添加面板：点击「Clipboard（剪贴板）」可直接读取已复制链接，也可选择「Manually（手动）」填写备注与 URL 添加，或使用扫码、本地文件导入。成功后首页顶部会显示配置卡片。',
        pencilTip: '推荐使用多数机场都支持的一键添加订阅，或者扫描二维码添加订阅的方式。机场往往也会提供比较详细的教程。',
      },
      {
        stepNumber: 3,
        title: '启动并允许 VPN',
        description: '先停用其他正在运行的 VPN 应用，再点击首页中央连接按钮（Tap to connect）。首次连接时 iOS 会提示 Hiddify 请求添加 VPN 配置，点击「允许」并完成系统密码或面容验证。连接成功后按钮变为绿色并显示已连接与延迟。',
      },
      {
        stepNumber: 4,
        title: '选择或切换节点',
        description: '默认通常使用「Auto（自动）」策略，自动测速并选用延迟最低的节点。如需指定线路，点击连接按钮下方的当前代理卡片进入「Proxies（代理）」列表手动点选，或点击右下角闪电图标重新测速。',
      },
      {
        stepNumber: 5,
        title: '浏览器验证与关闭',
        description: '打开 Safari 分别访问国内常用网站与需要代理的网站，确认都能正常加载后再使用其他应用。用完返回 Hiddify 首页再次点击连接按钮停止连接，并确认系统 VPN 状态已断开。',
      },
    ],
    advancedRules: [
      '订阅更新与切换：点击首页配置卡片左侧的双箭头刷新按钮即可更新节点列表；点击配置卡片本身可设置自动更新频率或在多份订阅间切换。',
      '服务模式与局域网共享：在首页底部打开「Quick settings（快捷设置）」，可切换 VPN 模式（默认，接管整机流量）或仅本地代理模式，也可按需开启局域网连接共享。',
      '地区分流规则设置：在设置中启用与所在地区匹配的绕过/分流规则（如中国大陆直连规则），避免国内应用和网站绕行代理；调整后重新连接生效。',
    ],
    faq: [
      {
        question: '导入订阅时提示 Invalid URL 或添加失败怎么办？',
        answer: '检查订阅链接是否复制完整，优先使用 https:// 开头的地址并确认订阅未过期；若服务方提供用户面板网页链接，可先在浏览器打开再通过页面入口一键导入或复制配置链接。不要将错误网页当成订阅反复导入。',
      },
      {
        question: '已连接但 Safari 打不开网页怎么办？',
        answer: '先断开连接确认本地网络正常，再点击配置卡片上的刷新按钮更新订阅，或进入 Proxies 页面更换其他节点后重连。求助排查时请提供报错提示，但隐藏订阅链接与账号密钥。',
      },
      {
        question: '在 App Store 搜索不到 Hiddify 怎么办？',
        answer: '该应用在部分地区商店未上架。请使用已上架地区（如美区）的本人 Apple 账户登录商店后再搜索下载，不要使用不可信的共享账户。',
      },
    ],
  },
  changelog: [],
};
