---
title: 2026 年数学奥林匹克竞赛（预赛）加试（A 卷）第 2 题解答
date: 2026-12-23 09:05:00
updated: 2026-12-23 09:05:00
tags:
  - 数学竞赛
  - 平面几何
  - 2026预赛加试
  - 四点共圆
categories:
  - 数学竞赛
cover: /img/2026-cmo-pre-p2/fig1-full-auxiliary.png
top_img: /img/cover-aurora.jpg
mathjax: true
description: 2026 年数学奥林匹克竞赛（预赛）加试（A 卷）第二题完整纯几何证明，附完整辅助构造图与局部导角放大图。
---

## 题目

> **2026 年数学奥林匹克竞赛（预赛）加试（A 卷）第 2 题（40 分）**
>
> 在锐角三角形 $ABC$ 中，$AB < AC$，$AD$ 是 $BC$ 边上的高，$H$ 为垂心，$O$ 为外心，$N$ 为 $HO$ 的中点，线段 $BD$ 内一点 $P$ 满足 $\angle PND = 2\angle PAD$。
>
> **证明**：直线 $BC$ 与三角形 $AOP$ 的外接圆相切。

---

## 思路分析与辅助图形

要证直线 $BC$ 与 $\triangle AOP$ 的外接圆相切于点 $P$，由弦切角逆定理，只需证明：

$$
\angle OPD = \angle OAP
$$

题中给出的核心条件是**倍角关系** $\angle PND = 2\angle PAD$ 与**中点** $N$（即九点圆圆心）。面对直角三角形 $\triangle ADP$ 中的倍角 $2\angle PAD$，最自然的辅助点便是斜边 $AP$ 的中点 $T$：

1. **构造四点共圆**：在 $\mathrm{Rt}\triangle ADP$ 中，$T$ 为斜边 $AP$ 中点，立得 $TA = TP = TD$ 且 $\angle PTD = 2\angle PAD = \angle PND$，从而 **$P, D, N, T$ 四点共圆**，立刻把角转移到点 $N$ 处：$\angle PNT = \angle PDT = 90^\circ - \angle PAD$。
2. **引入中位线转化目标角**：取 $AO$ 的中点 $U$，则 $TU$ 是 $\triangle APO$ 的中位线，有 $TU \parallel PO$，于是待证的 $\angle OPD$ 可转移为 $TU$ 与垂线 $UL \perp BC$ 的夹角 $90^\circ - \angle TUN$。
3. **关键等腰三角形**：利用垂心与外心的经典关系 $AH = 2OM$，可以发现 $UN$ 的中点 $S$ 与 $T$ 到直线 $BC$ 的距离同为 $\frac{1}{2}AD$，故 $TS$ 垂直平分 $UN$，从而 **$\triangle TUN$ 为等腰三角形（$TU = TN$）**！
4. **一步平角导角收尾**：取 $AH$ 中点 $K$，由九点圆性质（$NK = ND$ 且 $KN \parallel AO$）得到 $\angle DNL = \angle OAD$，在直线 $UL$ 左侧用平角 $180^\circ$ 直接算出 $\angle UNT = 90^\circ - \angle OAP$，再结合 $\angle TUN = \angle UNT$ 即得 $\angle OPD = \angle OAP$。

![图 1：2026 预赛加试第 2 题完整辅助构造](/img/2026-cmo-pre-p2/fig1-full-auxiliary.png)

![图 2：核心区域局部放大与导角链示意图](/img/2026-cmo-pre-p2/fig2-angle-chase.png)

---

## 完整证明

### 第一步：作辅助点并确立位置关系与 $AH = 2OM$

设 $M$ 为 $BC$ 的中点，分别取 $AP, AO, AH$ 的中点为 $T, U, K$，过点 $N$ 作 $NL \perp BC$ 于点 $L$。

1. **证明 $AH = 2OM$ 且 $AH \parallel OM$**：
   作 $\triangle ABC$ 外接圆的直径 $AA'$，连结 $A'B, A'C$。因为 $\angle ABA' = 90^\circ$ 且 $CH \perp AB$，故 $A'B \parallel CH$；同理 $A'C \parallel BH$。因此四边形 $BHCA'$ 为平行四边形，其对角线 $BC$ 与 $HA'$ 互相平分于 $BC$ 的中点 $M$。在 $\triangle AHA'$ 中，$O, M$ 分别为 $AA', HA'$ 的中点，故 $OM$ 为中位线，从而

$$
OM \parallel AH, \qquad AH = 2OM
$$

2. **确定各点在直线 $BC$ 两侧与垂线上的位置**：
   因为 $\triangle ABC$ 为锐角三角形，垂心 $H$ 在线段 $AD$ 内部，外心 $O$ 在 $\triangle ABC$ 内部（与 $A$ 在直线 $BC$ 同侧），且 $AD \perp BC$，$OM \perp BC$。
   又由 $AB < AC$，在 $\mathrm{Rt}\triangle ABD$ 与 $\mathrm{Rt}\triangle ACD$ 中有 $BD^2 = AB^2 - AD^2 < AC^2 - AD^2 = CD^2$，即 $BD < CD$，故垂足 $D$ 在线段 $BM$ 内。结合 $P$ 在线段 $BD$ 内，直线 $BC$ 上各点依次排列为 $B - P - D - M - C$，且点 $P$ 与点 $M, O$ 分别位于直线 $AD$ 的两侧，因此射线 $AD$ 落在 $\angle PAO$ 内部，有

$$
\angle OAP = \angle PAD + \angle OAD
$$

---

### 第二步：证明 $L, N, U$ 共线且 $TU = TN$

因为 $H, O$ 在直线 $BC$ 上的射影分别为 $D, M$，且 $N$ 为 $HO$ 的中点，所以 $N$ 在 $BC$ 上的射影 $L$ 是线段 $DM$ 的中点，且

$$
NL = \frac{HD + OM}{2}
$$

同理，$A, O$ 在直线 $BC$ 上的射影也分别为 $D, M$，而 $U$ 为 $AO$ 的中点，故 $U$ 在 $BC$ 上的射影同样为点 $L$，即 **$L, N, U$ 三点共线且 $UL \perp BC$**，同时有

$$
UL = \frac{AD + OM}{2}
$$

由于 $H$ 在线段 $AD$ 内部（$HD < AD$），且 $AH = 2OM$，我们有 $AD = AH + HD = 2OM + HD$，于是

$$
NL = \frac{HD + OM}{2} = \frac{AD + HD}{4} < \frac{AD}{2} < \frac{AD + OM}{2} = UL
$$

这说明点 $N$ 严格在线段 $UL$ 内部。设 $S$ 为线段 $UN$ 的中点，则点 $S$ 到直线 $BC$ 的距离为

$$
SL = \frac{UL + NL}{2} = \frac{AD + HD + 2OM}{4} = \frac{AD + AD}{4} = \frac{1}{2}AD
$$

另一方面，$T$ 是线段 $AP$ 的中点，点 $P \in BC$ 且 $AD \perp BC$，故点 $T$ 到直线 $BC$ 的距离也为 $\frac{1}{2}AD$，且 $T, S$ 均在直线 $BC$ 与 $A$ 同侧。因此 $TS \parallel BC$。

又因为 $UN \perp BC$，所以 $TS \perp UN$。而 $S$ 是 $UN$ 的中点，故 $TS$ 是线段 $UN$ 的垂直平分线，从而

$$
TU = TN
$$

（注：点 $T$ 位于直线 $AD$ 的 $B$ 侧，而 $U, N$ 位于直线 $AD$ 的 $C$ 侧，故 $T, U, N$ 不共线，$\triangle TUN$ 为非退化的等腰三角形。）

---

### 第三步：证明 $P, D, N, T$ 四点共圆并求 $\angle PNT$

在 $\mathrm{Rt}\triangle ADP$ 中，$\angle ADP = 90^\circ$，$T$ 为斜边 $AP$ 的中点，故 $TA = TP = TD$。因此 $\angle TDA = \angle TAD = \angle PAD$，由外角定理得

$$
\angle PTD = \angle TAD + \angle TDA = 2\angle PAD
$$

结合已知条件 $\angle PND = 2\angle PAD$，得 $\angle PTD = \angle PND$。又 $T, N$ 均在直线 $PD$ 的同侧（与 $A$ 同侧），故 **$P, D, N, T$ 四点共圆**。

由于 $P$ 在 $AD$ 的 $B$ 侧、$N$ 在 $AD$ 的 $C$ 侧，且 $N$ 到 $BC$ 的距离满足 $NL < \frac{1}{2}AD < AD$，点 $N$ 与点 $D$ 位于直线 $AP$（即直线 $PT$）的同侧。在圆 $(PDNT)$ 中，同弧 $PT$ 所对的圆周角相等，于是

$$
\angle PNT = \angle PDT = 90^\circ - \angle TDA = 90^\circ - \angle PAD
$$

---

### 第四步：求 $\angle DNL$ 并导角完成证明

因为 $K$ 是 $AH$ 的中点，所以 $KH = \frac{1}{2}AH = OM$ 且 $KH \parallel OM$（方向均从 $A$ 侧指向 $BC$），故四边形 $KHMO$ 为平行四边形。其对角线 $KM$ 与 $HO$ 互相平分，而 $N$ 为 $HO$ 的中点，因此 $N$ 也是 $KM$ 的中点。

在 $\mathrm{Rt}\triangle KDM$ 中，$\angle KDM = 90^\circ$，$N$ 为斜边 $KM$ 的中点，故 $NK = ND = NM$，于是 $\angle KDN = \angle DKN$。

又在 $\triangle AHO$ 中，$K, N$ 分别为 $AH, HO$ 的中点，故 $KN \parallel AO$（且 $N, O$ 同在直线 $AD$ 的 $C$ 侧），从而 $\angle DKN = \angle DAO = \angle OAD$。结合 $NL \parallel KD$（均垂直于 $BC$），由内错角相等得

$$
\angle DNL = \angle KDN = \angle DKN = \angle OAD
$$

现在考察过点 $N$ 且位于直线 $UL$ 左侧（即 $B$ 侧）的各条射线：因为 $T$ 到 $BC$ 的距离 $\frac{1}{2}AD > NL$，而 $P, D$ 在 $BC$ 上且 $P$ 在 $D$ 左侧，故在直线 $UL$ 左侧半平面内，射线 $NU, NT, NP, ND, NL$ 严格按逆时针依次排列。由平角关系得

$$
\angle UNT + \angle PNT + \angle PND + \angle DNL = 180^\circ
$$

将 $\angle PNT = 90^\circ - \angle PAD$、$\angle PND = 2\angle PAD$、$\angle DNL = \angle OAD$ 代入上式：

$$
\angle UNT = 180^\circ - (90^\circ - \angle PAD) - 2\angle PAD - \angle OAD = 90^\circ - (\angle PAD + \angle OAD) = 90^\circ - \angle OAP
$$

由第二步已证 $TU = TN$，在等腰 $\triangle TUN$ 中有

$$
\angle TUN = \angle UNT = 90^\circ - \angle OAP
$$

最后，在 $\triangle APO$ 中，$T, U$ 分别为 $AP, AO$ 的中点，故 $TU \parallel PO$。因为 $UL > \frac{1}{2}AD$（即 $U$ 到 $BC$ 的距离大于 $T$ 到 $BC$ 的距离），延长 $UT$ 必交直线 $BC$ 于点 $E$（位于 $L$ 左侧）。在 $\mathrm{Rt}\triangle ULE$ 中，$\angle ULE = 90^\circ$，且 $N$ 在线段 $UL$ 上，故 $\angle EUL = \angle TUN$；又 $EU \parallel PO$，同位角相等得

$$
\angle OPD = \angle UEL = 90^\circ - \angle EUL = 90^\circ - \angle TUN = \angle OAP
$$

由于 $O$ 在直线 $AD$ 的 $C$ 侧且到 $BC$ 的距离 $OM < \frac{1}{2}AD < AD$，射线 $PO$ 严格落在 $\angle APD$ 内部（即点 $A$ 与射线 $PD$ 位于弦 $PO$ 两侧）。根据弦切角逆定理，直线 $BC$ 与 $\triangle AOP$ 的外接圆相切于点 $P$。$\blacksquare$

---

## 关键结论速查表

| 辅助点 / 结构 | 几何性质 | 在证明中的作用 |
| --- | --- | --- |
| $T$（$AP$ 中点） | $TA = TP = TD$，$\angle PTD = 2\angle PAD$ | 与 $\angle PND = 2\angle PAD$ 构成四点共圆 $P, D, N, T$ |
| $U$（$AO$ 中点） | $L, N, U$ 共线，$UL \perp BC$，$TU \parallel PO$ | 把待证角 $\angle OPD$ 转化为 $90^\circ - \angle TUN$ |
| $S$（$UN$ 中点） | $SL = \frac{AD + HD + 2OM}{4} = \frac{1}{2}AD$ | 得 $TS \perp UN$，即 $TS$ 垂直平分 $UN$，证出 $TU = TN$ |
| $K$（$AH$ 中点） | $KHMO$ 为平行四边形，$NK = ND$，$KN \parallel AO$ | 导出 $\angle DNL = \angle KDN = \angle DKN = \angle OAD$ |
