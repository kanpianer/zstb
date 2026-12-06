import { SoftwareTool } from '../../../types/tutorial';

export const shadowrocket: SoftwareTool = {
  id: 'shadowrocket',
  name: 'Shadowrocket (小火箭)',
  shortName: 'Shadowrocket',
  system: 'ios',
  category: 'apple',
  tagline: 'iPhone / iPad 规则型代理工具，需自行提供服务器',
  description: 'Shadowrocket 是 iPhone / iPad 上的规则型代理客户端，可导入兼容订阅并按规则连接。购买软件不包含节点或代理服务。',
  iconName: 'Rocket',
  badgeText: '轻量规则代理',
  updatedAt: '2026-12-07',
  isOpenSource: false,
  license: '专有软件',
  price: '美国 App Store：US$2.99（2026-12-07 核查）',
  releasedAt: '2015-04-14',
  latestVersion: '2.2.93（美国商店 API；2026-10-29 发布）',
  updatePath: 'src/data/tutorials/ios/shadowrocket.ts',
  officialSite: 'https://shadowlaunch.com',
  appStoreUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
  specs: {
    compatibility: 'iOS 13.0 / iPadOS 13.0 或更高（本页只介绍 iOS）',
    architecture: 'iPhone / iPad（以商店兼容设备列表为准）',
    coreEngine: '专有实现；未确认完整底层引擎细节',
    // 主要协议来源：https://t.me/ShadowrocketNews/1321；https://t.me/ShadowrocketNews/1038；https://t.me/ShadowrocketNews/1335
    protocols: ['Shadowsocks', 'ShadowsocksR', 'VMess', 'VLESS（含 REALITY）', 'Trojan', 'Hysteria', 'Hysteria 2', 'TUIC', 'WireGuard', 'AnyTLS', 'HTTP(S)', 'SOCKS5', 'SSH', 'NaïveProxy'],
    trafficHandling: '系统 VPN 接管；按所选规则配置决定流向',
  },
  "tutorial": {
    "overview": "Shadowrocket 用于导入节点并连接 VPN，购买应用不包含代理服务。请从 [官方 App Store 页面](https://apps.apple.com/us/app/shadowrocket/id932747118) 安装。",
    "prerequisites": [
      "iOS / iPadOS 13+ 与可购买应用的本人 Apple 账户",
      "服务方明确标注适用于 Shadowrocket 的节点或订阅",
      "订阅含凭据，请勿公开；节点订阅与规则文件用途不同"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "购买并安装应用",
        "description": "通过官方 App Store 页面核对应用 ID 932747118、销售方 Shadow Launch Technology Limited，再按当前地区价格购买安装。不使用不可信共享 Apple 账户。"
      },
      {
        "stepNumber": 2,
        "title": "添加兼容订阅",
        "description": "机场一般提供一键导入和扫描二维码添加订阅功能，添加订阅成功后，会在界面显示订阅的所有节点。如果是自建节点，复制节点链接后回到软件，会提示是否允许粘粘，允许后即可导入节点。",
        "pencilTip": "推荐使用多数机场都支持的一键添加订阅，或者扫描二维码添加订阅的方式。机场往往也会提供比较详细的教程。"
      },
      {
        "stepNumber": 3,
        "title": "选择节点",
        "description": "在节点列表中选一个节点，按住节点向右滑可测试节点通性，数值越小越好，超时一般代表着节点不可用。「配置」选项的「本地文件」处一般有机场的分流规则，分流规则指的是规定哪些网址通过哪些服务器节点连接或直连。你也可以到 [Shadowrocket-ADBlock-Rules-Forever](https://github.com/Johnshall/Shadowrocket-ADBlock-Rules-Forever) 获取不同的分流规则。\n"
      },
      {
        "stepNumber": 4,
        "title": "连接并授权 VPN",
        "description": "打开右上方的连接开关，首次按 iOS 提示允许添加 VPN 配置并完成系统认证。通知栏显示VPN图标就代表节点已经连接，可以翻墙了。"
      },
      {
        "stepNumber": 5,
        "title": "浏览器验证与关闭",
        "description": "打开浏览器，分别访问日常网站和需要代理的网站。确认网页能加载，而不只看 VPN 图标。结束使用时关闭 Shadowrocket 的连接开关，确认系统 VPN 状态已断开。"
      }
    ],
    "advancedRules": [
      "规则分流设置：日常建议保持「配置（Config）」模式，并使用带分流规则的订阅或导入可信规则（如 [Shadowrocket-ADBlock-Rules-Forever](https://github.com/Johnshall/Shadowrocket-ADBlock-Rules-Forever)），让国内网站与应用直连而不绕行；切换规则前先备份原配置。",
      "订阅自动更新：在「设置 → 订阅」中开启「打开时更新」或定时后台更新，节点变更后自动同步；更新后检查当前所选线路是否仍可用。",
      "按需连接（On Demand）：在「设置 → 按需连接」中按需配置 Wi-Fi / 蜂窝网络自动重连策略，减少锁屏或切换网络后的断连；排查网络异常时建议先关闭。"
    ],
    "faq": [
      {
        "question": "订阅无法导入或没有节点怎么办？",
        "answer": "检查链接是否复制完整、订阅是否有效，并让服务方提供适用于当前 Shadowrocket 的订阅。购买应用不附带节点；不要把规则文件或登录页地址当订阅。"
      },
      {
        "question": "已连接但 Safari 无法访问怎么办？",
        "answer": "先断开确认手机本身能上网，再更新订阅、换节点并重连。如果只有个别网站异常，检查当前路由方式和规则；发送日志前遮盖订阅地址和密码。"
      },
      {
        "question": "连接后国内应用变慢怎么办？",
        "answer": "先停止连接作对比。若断开后恢复，检查规则是否把该应用的网站送到了代理，再选择合适的规则配置或线路；不要一次更改多个设置。"
      }
    ]
  },
  changelog: [],
};
