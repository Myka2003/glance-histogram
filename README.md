# Glance 区间分布

独立展示组件。buckets 是等长列数组：区间名 / 频次。按输入顺序呈现，数值为有限非负数。链接只允许当前页查询串；调用方负责分段、聚合与分页。无网络请求、凭据或业务 SQL。

接入：按 example.yml 配置接口 → 参考 contract.sql 转置列 → 组件装配器固定版本并注入 data-scope → 加载 lifelog-visual runtime 与主题样式 → node --test。可在其他视觉组件中用同一数据契约按需挂载。自适应容器宽度，使用 Glance 字号、--lifelog-s0…s7 深浅色板与文字标注。
