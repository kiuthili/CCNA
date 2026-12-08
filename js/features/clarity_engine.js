// ============================================================================
// CCNA NETWORK ACADEMY — UNIVERSAL CLARITY, VISUALIZATION & MEMORY ENGINE
// Solves "Khó hiểu — Khó hình dung — Khó nhớ" across 100% of the website:
//   1. Instant Plain-Vietnamese Jargon Tooltip (55+ networking terms) on hover/click
//   2. Visual Flow Storyboard Diagrams (see how packets/concepts actually move!)
//   3. Memorable Vietnamese Mnemonics / Memory Hooks ("Mẹo nhớ thần thánh")
//   4. 1-Click "Giải thích như kể chuyện (cho người mới 0 biết gì)" AI button
// ============================================================================

(function () {
  "use strict";

  // 55+ Most Confusing CCNA Terms explained in 1 ultra-simple Vietnamese sentence!
  const PLAIN_JARGON = {
    "MAC": "Thẻ căn cước gắn cứng trên card mạng (48-bit), không trùng nhau — Switch dùng địa chỉ này để giao đúng cổng.",
    "IP": "Số nhà logic của thiết bị trong mạng (VD: 192.168.1.10) — Router dùng để dẫn đường đi qua nhiều mạng.",
    "IPv4": "Địa chỉ IP truyền thống dài 32 bit (4 số cách nhau bằng dấu chấm, VD: 192.168.1.1).",
    "IPv6": "Địa chỉ IP thế hệ mới dài 128 bit viết bằng chữ+số Hex (VD: 2001:db8::1) để không bao giờ cạn kiệt.",
    "Subnet Mask": "Cái kéo cắt địa chỉ IP làm 2 nửa: nửa trước là Tên Khu Phố (Network), nửa sau là Số Nhà (Host).",
    "Wildcard Mask": "Số ngược lại của Subnet Mask (lấy 255.255.255.255 trừ đi) — dùng khi viết lệnh OSPF và ACL.",
    "Default Gateway": "Cổng ra khỏi khu phố — chính là IP của Router nối mạng văn phòng bạn ra Internet.",
    "VLAN": "Tường ngăn ảo chia 1 con Switch vật lý thành nhiều phòng ban riêng biệt (Kế toán, Kỹ thuật...) cho bảo mật.",
    "Trunk": "Đường cao tốc (cổng nối Switch-Switch hoặc Switch-Router) cho phép nhiều VLAN đi chung trên 1 sợi dây.",
    "802.1Q": "Chiếc tem dán 4 byte ghi số VLAN lên gói tin khi đi qua dây Trunk để đầu bên kia biết gói đó của phòng nào.",
    "STP": "Anh bảo vệ tự động khóa 1 sợi dây dự phòng giữa các Switch để gói tin không chạy vòng tròn làm treo mạng.",
    "RSTP": "Phiên bản tốc độ cao của STP (hội tụ chỉ 1–2 giây thay vì 30–50 giây).",
    "BPDU": "Gói tin 'chào hỏi' mà các Switch gửi cho nhau mỗi 2 giây để bầu ra Switch sếp lớn (Root Bridge).",
    "EtherChannel": "Bó 2–8 sợi dây mạng lại thành 1 đường ống lớn duy nhất để nhân đôi tốc độ và dự phòng đứt dây.",
    "LACP": "Giao thức chuẩn quốc tế dùng để tự động bó nhiều dây thành EtherChannel (chạy được mọi hãng Switch).",
    "ARP": "Hét to cả phòng: 'Ai đang giữ IP này giơ tay cho xin địa chỉ MAC!' (đổi từ IP sang MAC trong cùng LAN).",
    "DHCP": "Anh lễ tân tự động phát số phòng (IP, Subnet Mask, Gateway, DNS) cho máy tính vừa cắm mạng.",
    "DORA": "4 bước xin IP của DHCP: Discover (Tìm) → Offer (Chào) → Request (Xin) → Ack (Chốt).",
    "DNS": "Cuốn danh bạ điện thoại đổi tên web dễ nhớ (google.com) thành số IP (142.250.x.x) cho máy tính hiểu.",
    "NAT": "Phiên dịch đổi địa chỉ IP nội bộ (Private) sang IP công cộng (Public) để ra được ngoài Internet.",
    "PAT": "NAT Overload — cho hàng trăm máy công ty dùng chung ĐÚNG 1 IP Public ra Internet bằng cách gắn số Port khác nhau.",
    "OSPF": "Giao thức giúp các Router tự nói chuyện, vẽ bản đồ toàn mạng và tự tìm đường ngắn nhất (AD = 110).",
    "HSRP": "Cho 2 Router đứng cạnh nhau dùng chung 1 IP ảo — con chính chết là con dự phòng lên thay ngay trong vài giây.",
    "ACL": "Danh sách bảo vệ cổng (Access Control List) quy định IP/Port nào được phép đi qua (permit) hoặc bị chặn (deny).",
    "TCP": "Giao thức gửi hàng CÓ KÝ NHẬN (bắt tay 3 bước, mất gói gửi lại) — dùng cho Web, Mail, SSH.",
    "UDP": "Giao thức gửi hàng SIÊU TỐC KHÔNG CHỜ KÝ NHẬN — dùng cho gọi Zoom, VoIP, Game, DNS, DHCP.",
    "TTL": "Tuổi thọ của gói tin IP — đi qua mỗi Router bị trừ 1, về 0 là hủy ngay để gói tin không bay lạc mãi mãi.",
    "PDU": "Tên gọi của gói dữ liệu ở từng tầng: Data (L7) → Segment (L4) → Packet (L3) → Frame (L2) → Bits (L1).",
    "Frame": "Chiếc phong bì ở Tầng 2 (Data Link) có dán địa chỉ MAC nguồn & đích — thứ mà Switch đọc.",
    "Packet": "Gói tin ở Tầng 3 (Network) có ghi địa chỉ IP nguồn & đích — thứ mà Router đọc.",
    "Segment": "Mảnh dữ liệu ở Tầng 4 (Transport) có gắn số Port (80, 443, 22...) của TCP/UDP.",
    "Broadcast": "Gửi loa phát thanh tới TẤT CẢ mọi máy trong cùng mạng LAN (Switch cho qua, Router chặn lại).",
    "Unicast": "Gửi riêng 1-kèm-1 từ đúng 1 máy gửi tới đúng 1 máy nhận.",
    "Multicast": "Gửi cho 1 nhóm người đã đăng ký nghe (VD: các Router OSPF nghe nhau ở 224.0.0.5).",
    "LPM": "Longest Prefix Match — Router luôn chọn đường có mạng chi tiết nhất (Prefix dài nhất, VD /28 thắng /24).",
    "NVRAM": "Bộ nhớ lưu cứng trên Router/Switch — tắt điện không mất (phải gõ lệnh `wr` để lưu vào đây).",
    "PoE": "Cấp điện trực tiếp qua dây cáp mạng RJ-45 cho Wi-Fi AP, Camera IP, Điện thoại bàn (không cần ổ cắm điện).",
    "SFP": "Cục thu phát cắm vào khe bên phải Switch để chuyển đổi sang đầu nối dây cáp quang.",
    "SSH": "Điều khiển Router/Switch từ xa qua dòng lệnh CÓ MÃ HÓA bảo mật (Port 22 — luôn dùng thay Telnet).",
    "Telnet": "Điều khiển từ xa KHÔNG MÃ HÓA (Port 23 — gửi mật khẩu dạng chữ rõ, rất nguy hiểm!).",
    "Syslog": "Hộp đen máy bay thu thập nhật ký sự cố của toàn bộ Router/Switch về 1 máy chủ (UDP 514, mức 0–7).",
    "SNMP": "Hệ thống giám sát sức khỏe (CPU, RAM, cổng sống/chết) của thiết bị mạng tự động (UDP 161/162).",
    "QoS": "Làn đường VIP ưu tiên cho cuộc gọi Zoom/VoIP đi trước, không bị giật lag khi người khác tải file nặng.",
    "SDN": "Tách bộ não điều khiển (Control Plane) gom về 1 phần mềm trung tâm để cấu hình hàng trăm thiết bị cùng lúc.",
    "REST API": "Cửa sổ giao tiếp chuẩn HTTP (GET/POST/PUT/DELETE) cho phép phần mềm tự động lấy dữ liệu hoặc cấu hình mạng.",
    "JSON": "Định dạng văn bản siêu gọn dạng `{\"tên\": \"giá trị\"}` mà máy tính và API dùng để trao đổi dữ liệu.",
    "APIPA": "Địa chỉ cứu hộ tự sinh `169.254.x.x` khi máy tính KHÔNG xin được IP từ DHCP Server!",
    "CIDR": "Cách viết gọn Subnet Mask bằng dấu gạch chéo (VD: `/24` thay vì viết dài dòng `255.255.255.0`).",
    "VLSM": "Chia mạng con linh hoạt vừa khít từng phòng ban (phòng lớn chia trước, phòng nhỏ chia sau) để khỏi lãng phí IP.",
    "WLC": "Bộ não trung tâm (Wireless LAN Controller) quản lý đồng loạt hàng trăm cục phát Wi-Fi trong công ty.",
    "CAPWAP": "Đường hầm mã hóa nối giữa các cục phát Wi-Fi (AP) và bộ điều khiển trung tâm WLC.",
    "Half-Duplex": "Chế độ bộ đàm: tại 1 thời điểm chỉ được nói HOẶC nghe (dễ đụng độ gói tin).",
    "Full-Duplex": "Chế độ điện thoại: nói và nghe đồng thời 2 chiều cùng lúc, tốc độ nhân đôi, không đụng độ.",
    "Loopback": "Cổng ảo tạo bằng phần mềm trên Router — không bao giờ bị đứt cáp, chuyên dùng làm OSPF Router-ID."
  };

  // Visual Flow Storyboards & Memorable Vietnamese Memory Hooks for Modules 1..17
  const MODULE_VISUAL_HOOKS = {
    1: {
      flow: ["💻 PC / Điện thoại (End Device)", "〰️ Cáp / Wi-Fi (Media)", "🔀 Switch (Trong 1 LAN)", "🌐 Router (Ra Internet)"],
      hook: "Nhớ 3 chữ cái: **ĐẦU** (PC) – **DÂY** (Cáp/Wi-Fi) – **DẪN** (Switch nối cùng phòng, Router nối khác phòng)."
    },
    2: {
      flow: ["Router> (User: Chỉ nhìn)", "gõ enable → Router# (Xem hết)", "gõ conf t → (config)# (Sửa đồ)", "gõ wr → Lưu vào NVRAM"],
      hook: "Thần chú 3 bước vào cấu hình: **`en` → `conf t` → cấu hình → `wr`** (Quên `wr` là cúp điện mất sạch!)."
    },
    3: {
      flow: ["L7 Data (Nội dung)", "L4 Segment (+Port)", "L3 Packet (+IP)", "L2 Frame (+MAC)", "L1 Bits (0/1)"],
      hook: "Câu thần chú 7 tầng OSI từ trên xuống (A-P-S-T-N-D-P): **\"Anh Phải Sống Thật Ngon Đẹp Phần\"**!"
    },
    4: {
      flow: ["Cáp đồng UTP (≤ 100m)", "Cáp quang MMF (≤ 550m)", "Cáp quang SMF (vài chục km)", "Wi-Fi (Sóng vô tuyến)"],
      hook: "Mẹo chọn cáp đồng: **\"KHÁC loại thì THẲNG (PC–Switch, Switch–Router), GIỐNG loại thì CHÉO\"**!"
    },
    5: {
      flow: ["128 | 64 | 32 | 16", "8 | 4 | 2 | 1", "Bật số nào = Cộng số đó!", "VD: 128 + 64 = 192"],
      hook: "Chỉ cần thuộc 4 mốc vàng đi thi Subnet: **1 bit = 128, 2 bit = 192, 3 bit = 224, 4 bit = 240**!"
    },
    6: {
      flow: ["PC A (MAC A)", "→ Switch (Giữ nguyên MAC)", "→ Router (ĐỔI MAC mới!)", "→ PC B (IP vẫn giữ nguyên)"],
      hook: "Quy tắc bất di bất dịch: **\"Qua Router thì ĐỔI MAC, KHÔNG ĐỔI IP\"** (trừ khi có NAT)!"
    },
    7: {
      flow: ["Frame vào cổng Switch", "1. Học MAC Nguồn vào bảng", "2. Tra MAC Đích", "Có → Gửi 1 cổng | Chưa → Flood"],
      hook: "Switch thông minh ở 2 việc: **\"Học Nguồn (Source) — Tra Đích (Dest)\"**."
    },
    8: {
      flow: ["PC kiểm tra IP đích", "Cùng mạng? → Gửi thẳng Switch", "Khác mạng? → Gửi Default Gateway", "Router tra bảng Routing Table"],
      hook: "Không có **Default Gateway** = chỉ đi chơi được trong xóm (LAN), không ra được đường lớn (Internet)!"
    },
    9: {
      flow: ["Biết IP, chưa biết MAC", "📢 ARP Request (Broadcast cả LAN)", "🙋 ARP Reply (Unicast trả lời)", "💾 Lưu vào ARP Cache"],
      hook: "Nhớ nhanh: **ARP HỎI = Hét cả phòng (Broadcast)**, **ARP ĐÁP = Nói nhỏ 1-1 (Unicast)**!"
    },
    10: {
      flow: ["interface g0/0", "ip address <IP> <Mask>", "no shutdown (MỞ CỬA!)", "show ip int br → UP/UP"],
      hook: "Khác biệt sống còn: **\"Switch cắm là chạy — Router mặc định TẮT, phải gõ `no sh` mới lên!\"**"
    },
    11: {
      flow: ["IP/CIDR (VD: /26)", "Mask: 255.255.255.192", "Magic Number: 256 - 192 = 64", "Mạng nhảy: 0, 64, 128, 192"],
      hook: "Thần chú Magic Number: **Lấy 256 trừ số Mask lẻ = Bước nhảy mạng con** (tính ra Network & Broadcast trong 10 giây)!"
    },
    12: {
      flow: ["2001:0db8:0000:0000:0001", "1. Bỏ số 0 đầu → db8", "2. Gom cụm 0000 → ::", "Kết quả: 2001:db8::1"],
      hook: "2 luật vàng IPv6: **Bỏ 0 đứng ĐẦU** (không bỏ 0 cuối!) và **dấu `::` chỉ được dùng ĐÚNG 1 LẦN**!"
    },
    13: {
      flow: ["ping 127.0.0.1 (Test máy mình)", "ping Gateway (Test LAN)", "ping 8.8.8.8 (Test Internet)", "tracert (Tìm trạm bị đứt)"],
      hook: "Thứ tự khám bệnh mạng: **Ping chính mình → Ping Router → Ping 8.8.8.8 → Ping google.com (test DNS)**!"
    },
    14: {
      flow: ["TCP: SYN → SYN-ACK → ACK", "(Chắc chắn: Web, SSH, Mail)", "UDP: Gửi thẳng không chờ", "(Siêu nhanh: Zoom, DNS, DHCP)"],
      hook: "Mẹo phân biệt: **TCP = Chuyển phát nhanh có ký nhận**, **UDP = Gọi điện / Livestream (nhanh là nhất)**!"
    },
    15: {
      flow: ["DHCP (DORA) → Nhận IP", "DNS (Port 53) → Đổi tên ra IP", "HTTPS (Port 443) → Mở Web an toàn"],
      hook: "Bộ 3 dịch vụ mở máy là chạy: **DORA (xin IP) → DNS 53 (tìm địa chỉ) → HTTPS 443 (vào web)**!"
    },
    16: {
      flow: ["enable secret (Mã hóa)", "service password-encryption", "transport input ssh (Tắt Telnet)", "Port Security (Khóa MAC lạ)"],
      hook: "3 khóa chống hack cơ bản trên Cisco: **Secret (không dùng password) + SSH 22 (bỏ Telnet 23) + Port Security**!"
    },
    17: {
      flow: ["L1: Đèn cáp xanh chưa?", "L2: Đúng VLAN/MAC chưa?", "L3: Đúng IP/Gateway chưa?", "L7: DNS/Firewall có chặn?"],
      hook: "Khi mất mạng đừng hoảng: **Kiểm tra từ DƯỚI LÊN (Dây cáp → Switch → IP/Ping → DNS)** — 80% lỗi nằm ở L1–L3!"
    }
  };

  const MASTERY_VISUAL_HOOKS = {
    1: { flow: ["PC → Access Port (1 VLAN)", "Switch ↔ Switch → Trunk (802.1Q)", "STP chặn vòng lặp", "LACP gộp nhiều dây"], hook: "Nhớ câu: **Access cho PC (1 VLAN) — Trunk cho Switch/Router (nhiều VLAN gắn thẻ 802.1Q)**!" },
    2: { flow: ["Laptop Wi-Fi", "→ Lightweight AP", "→ Đường hầm CAPWAP", "→ WLC trung tâm"], hook: "Băng tần 2.4GHz chỉ nhớ đúng 3 số thần thánh không nhiễu: **1 – 6 – 11**!" },
    3: { flow: ["1. Xét LPM (Prefix dài nhất)", "2. Xét AD nhỏ nhất", "3. Xét Metric (Cost)", "HSRP dự phòng Gateway"], hook: "Luật thép chọn đường Router: **\"DÀI (/28) thắng NGẮN (/24) TRƯỚC → sau đó mới so AD nhỏ!\"**" },
    4: { flow: ["PC Private (Inside Local)", "→ Router PAT/NAT", "→ IP Public (Inside Global)", "→ Internet"], hook: "Syslog 0–7: **\"Số 0 là CHÁY NHÀ (nặng nhất), số 7 là Debug (nhẹ nhất)\"**!" },
    5: { flow: ["Code YAML / JSON", "→ REST API / Ansible (SSH)", "→ Controller SDN", "→ Tự cấu hình 1000 Switch"], hook: "Ansible = **Agentless (không cài gì lên thiết bị) + SSH + YAML**!" },
    6: { flow: ["1. Backup running-config", "2. Kiểm tra L1 → L3 → L7", "3. Sửa & Ping verify", "4. Lưu cấu hình (wr)"], hook: "Quy tắc sinh tồn khi đi làm: **\"Chưa backup `show run` thì ĐỪNG BAO GIỜ gõ lệnh sửa!\"**" },
    7: { flow: ["BPDU Guard (Cổng PC)", "Root Guard (Chống cướp Root)", "Loop Guard (Đứt quang 1 chiều)", "Terraform IaC + AI Ops"], hook: "Phân biệt: **BPDU Guard khóa cổng PC**, còn **Root Guard bảo vệ ngôi vương Root Bridge**!" },
    8: { flow: ["Dây tường → Patch Panel", "→ Dây Patch ngắn → Switch RJ-45", "→ Khe SFP+ Quang → Core/Server"], hook: "Nhìn tủ Rack thật: **Cổng đồng RJ-45 bên trái, khe quang SFP bên phải, cổng Console màu xanh dương**!" },
    9: { flow: ["Cisco: Access = PC", "Aruba/UniFi: Untagged (U)", "Cisco: Trunk = Switch/AP", "Aruba/UniFi: Tagged (T)"], hook: "Công thức đổi hãng trong 1 giây: **Access = U (Untagged)**, **Trunk = T (Tagged)**!" },
    10: { flow: ["Switch PoE → IP Phone (SW)", "→ Nối tiếp sang PC", "Máy in → IP tĩnh RAW 9100", "Scan → SMB Port 445"], hook: "Cài máy in văn phòng: **Luôn chọn Standard TCP/IP Port 9100 — né xa cổng WSD!**" }
  };

  // Create reusable floating tooltip element
  let tooltipEl = null;
  function ensureTooltipEl() {
    if (tooltipEl) return tooltipEl;
    tooltipEl = document.createElement("div");
    tooltipEl.id = "ccna-jargon-tooltip";
    tooltipEl.className = "ccna-jargon-tooltip";
    tooltipEl.hidden = true;
    document.body.appendChild(tooltipEl);
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".jargon-hint")) {
        tooltipEl.hidden = true;
      }
    });
    return tooltipEl;
  }

  function showJargonTooltip(targetEl) {
    const term = targetEl.dataset.jargon;
    const desc = PLAIN_JARGON[term];
    if (!desc) return;
    const tip = ensureTooltipEl();
    tip.innerHTML = `<div class="jt-term">🔍 ${term} là gì?</div><div class="jt-desc">${desc}</div>`;
    tip.hidden = false;
    const rect = targetEl.getBoundingClientRect();
    const top = Math.max(12, rect.top - tip.offsetHeight - 10);
    const left = Math.min(window.innerWidth - tip.offsetWidth - 14, Math.max(12, rect.left + rect.width / 2 - tip.offsetWidth / 2));
    tip.style.top = `${top}px`;
    tip.style.left = `${left}px`;
  }

  // Build single compiled regex for all jargon terms (longest first to avoid partial matches)
  const sortedTerms = Object.keys(PLAIN_JARGON).sort((a, b) => b.length - a.length);
  const JARGON_REGEX = new RegExp(`\\b(${sortedTerms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "g");

  function decorateJargonInContainer(rootEl) {
    if (!rootEl) return;
    const FORBIDDEN = new Set(["CODE", "PRE", "SCRIPT", "STYLE", "BUTTON", "A", "INPUT", "TEXTAREA", "SELECT", "H1", "H2", "H3", "H4", "SVG", "MARK"]);
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || node.nodeValue.trim().length < 2) return NodeFilter.FILTER_REJECT;
        let p = node.parentElement;
        while (p && p !== rootEl) {
          if (FORBIDDEN.has(p.tagName) || p.classList.contains("jargon-hint") || p.classList.contains("ios-sim-shell")) {
            return NodeFilter.FILTER_REJECT;
          }
          p = p.parentElement;
        }
        return JARGON_REGEX.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    const nodesToProcess = [];
    let n;
    while ((n = walker.nextNode())) {
      nodesToProcess.push(n);
      if (nodesToProcess.length > 220) break; // keep DOM super snappy
    }

    nodesToProcess.forEach((textNode) => {
      const text = textNode.nodeValue;
      JARGON_REGEX.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let match;
      let matched = false;
      while ((match = JARGON_REGEX.exec(text)) !== null) {
        matched = true;
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
        }
        const span = document.createElement("span");
        span.className = "jargon-hint";
        span.dataset.jargon = match[1];
        span.textContent = match[1];
        span.setAttribute("tabindex", "0");
        span.addEventListener("mouseenter", () => showJargonTooltip(span));
        span.addEventListener("click", (e) => {
          e.stopPropagation();
          showJargonTooltip(span);
        });
        span.addEventListener("mouseleave", () => {
          if (tooltipEl) tooltipEl.hidden = true;
        });
        frag.appendChild(span);
        lastIdx = match.index + match[0].length;
      }
      if (matched) {
        if (lastIdx < text.length) frag.appendChild(document.createTextNode(text.slice(lastIdx)));
        textNode.parentNode && textNode.parentNode.replaceChild(frag, textNode);
      }
    });
  }

  // Inject Visual Flow Storyboard + Memory Hook + 1-Click ELI10 AI Explain into Core Digest Cards
  function injectVisualFlowAndMemoryHook(detailEl) {
    const digestCard = detailEl.querySelector("#guided-eli5-card, #mastery-core-digest-card");
    if (!digestCard || digestCard.querySelector(".clarity-visual-wrap")) return;

    const isMastery = digestCard.id === "mastery-core-digest-card";
    const itemId = isMastery
      ? (typeof activeMasteryId !== "undefined" ? activeMasteryId : 1)
      : (typeof activeModuleId !== "undefined" ? activeModuleId : 1);
    const data = isMastery ? MASTERY_VISUAL_HOOKS[itemId] : MODULE_VISUAL_HOOKS[itemId];
    if (!data) return;

    const stepsHtml = data.flow
      .map((step, i) => `
        <div class="cvf-box">
          <span class="cvf-step-num">${i + 1}</span>
          <span>${step}</span>
        </div>
        ${i < data.flow.length - 1 ? `<span class="cvf-arrow">→</span>` : ""}
      `)
      .join("");

    const formattedHook = typeof formatRichText === "function" ? formatRichText(data.hook) : data.hook;
    const html = `
      <div class="clarity-visual-wrap">
        <div class="digest-section-lbl">🎬 Hình dung nhanh bằng sơ đồ luồng (nhìn 3 giây là hiểu):</div>
        <div class="clarity-flow-strip">${stepsHtml}</div>
        <div class="clarity-memory-hook">
          <div class="cmh-text">🧠 <strong>Mẹo nhớ thần thánh:</strong> ${formattedHook}</div>
          <button type="button" class="ws-btn cmh-eli10-btn">🤖 Vẫn chưa hiểu? Kể chuyện dễ hiểu hơn!</button>
        </div>
        <div class="clarity-jargon-tip">💡 <em>Mẹo: Rê chuột hoặc bấm vào bất kỳ từ <span class="jargon-sample-dot">gạch chân chấm</span> nào trên trang để xem giải thích tiếng Việt siêu dễ hiểu ngay lập tức!</em></div>
      </div>
    `;

    const quickCheck = digestCard.querySelector(".digest-quick-check");
    if (quickCheck) quickCheck.insertAdjacentHTML("beforebegin", html);
    else digestCard.insertAdjacentHTML("beforeend", html);

    digestCard.querySelector(".cmh-eli10-btn")?.addEventListener("click", () => {
      if (typeof window.openAiTutorModal === "function") {
        const title = detailEl.querySelector(".module-heading")?.textContent?.trim() || "bài học này";
        window.openAiTutorModal(
          `Hãy giải thích bài "${title}" cực kỳ đơn giản như đang kể chuyện cho người mới hoàn toàn chưa biết gì về IT (dùng ví dụ đời thường, không dùng từ chuyên ngành khó hiểu, chỉ khoảng 6-8 dòng ngắn gọn).`
        );
      }
    });
  }

  function runClarityPass() {
    const detailEl = document.getElementById("module-detail");
    if (!detailEl) return;
    injectVisualFlowAndMemoryHook(detailEl);
    decorateJargonInContainer(detailEl);
  }

  function initClarityEngine() {
    const detail = document.getElementById("module-detail");
    if (!detail) return;
    let timer = null;
    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(runClarityPass, 90);
    };
    schedule();
    const obs = new MutationObserver(() => schedule());
    obs.observe(detail, { childList: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initClarityEngine);
  } else {
    initClarityEngine();
  }

  window.CCNA_PLAIN_JARGON = PLAIN_JARGON;
})();
