// ============================================================================
// CCNA NETWORK ACADEMY — CORE DIGEST (17 MODULES — ZERO FLUFF, 2-MIN CLARITY)
// Hand-crafted, laser-focused beginner summaries for all 17 Modules.
// Eliminates walls of text & off-topic tangents while keeping full reference
// content 1 click away.
// ============================================================================

window.CCNA_CORE_DIGEST = {
  1: {
    oneLiner: "Mạng máy tính chỉ gồm 3 mảnh ghép: Thiết bị cuối (PC) + Đường truyền (Dây/Wi-Fi) + Thiết bị dẫn đường (Switch/Router).",
    analogy: "Giống hệ thống giao thông: Nhà bạn là PC, đường nhựa là Cáp/Wi-Fi, ngã tư trong khu phố là Switch, còn trạm cao tốc nối các tỉnh là Router.",
    bullets: [
      "<strong>End Devices (Thiết bị cuối)</strong>: Nơi tạo hoặc nhận dữ liệu (PC, Điện thoại, Server, Máy in).",
      "<strong>Switch</strong>: Nối các máy tính <em>trong cùng 1 mạng nội bộ (LAN)</em>.",
      "<strong>Router</strong>: Nối <em>nhiều mạng khác nhau</em> lại với nhau (VD: nối văn phòng ra Internet).",
      "<strong>3 loại đường truyền</strong>: Cáp đồng (rẻ, tối đa 100m), Cáp quang (ánh sáng, siêu nhanh, đi xa vài km), Wi-Fi (sóng vô tuyến)."
    ],
    compare: [
      ["Switch", "Nối các máy trong CÙNG 1 phòng / 1 mạng LAN"],
      ["Router", "Nối các mạng KHÁC nhau / Đưa mạng LAN ra Internet"],
      ["LAN vs WAN", "LAN = mạng nội bộ công ty; WAN = nối nhiều chi nhánh xa qua nhà mạng ISP"]
    ],
    mustKnowCmds: ["ipconfig — xem IP máy tính", "ping 192.168.1.1 — thử kết nối tới Router"],
    quickCheck: {
      q: "Bạn muốn nối 20 máy tính trong cùng 1 phòng văn phòng với nhau, cần mua thiết bị nào?",
      opts: ["Switch", "Router", "Modem 4G"],
      ans: 0,
      why: "Switch dùng để kết nối các thiết bị trong cùng một mạng nội bộ (LAN)."
    }
  },
  2: {
    oneLiner: "Học cách vào màn hình đen (CLI) của Switch/Router để đặt tên, đặt mật khẩu và lưu cấu hình.",
    analogy: "Giống như mở khóa nhà: User Mode (>) chỉ đứng ngoài sân nhìn; Privileged Mode (#) là vào trong nhà; Config Mode ((config)#) là được sửa đồ đạc.",
    bullets: [
      "<strong>3 chế độ CLI cốt lõi</strong>: <code>&gt;</code> (Xem cơ bản) &rarr; gõ <code>enable</code> vào <code>#</code> (Xem tất cả) &rarr; gõ <code>conf t</code> vào <code>(config)#</code> (Cấu hình).",
      "<strong>RAM vs NVRAM</strong>: Lệnh bạn gõ nằm trong <strong>RAM</strong> (tắt điện là mất!). Phải gõ <code>wr</code> hoặc <code>copy run start</code> để lưu vào <strong>NVRAM</strong>.",
      "<strong>Cắm dây Console</strong>: Dùng dây xanh ngọc nối Laptop vào cổng Console của Switch khi mới khui hộp."
    ],
    compare: [
      ["Running-Config (RAM)", "Đang chạy hiện tại — mất sạch nếu rút điện"],
      ["Startup-Config (NVRAM)", "Lưu cứng — khởi động lại vẫn còn nguyên"]
    ],
    mustKnowCmds: ["enable -> configure terminal", "hostname SW1", "copy running-config startup-config (hoặc wr)"],
    quickCheck: {
      q: "Bạn cấu hình xong Switch nhưng quên gõ lệnh lưu, sau đó cúp điện. Điều gì xảy ra?",
      opts: ["Mất sạch cấu hình vừa làm", "Switch tự động lưu giúp", "Switch bị hỏng phần cứng"],
      ans: 0,
      why: "Mọi lệnh vừa gõ chỉ nằm trong RAM (running-config), phải lưu vào NVRAM bằng `wr`."
    }
  },
  3: {
    oneLiner: "Dữ liệu trước khi đi qua dây mạng được bọc qua nhiều lớp (Đóng gói) theo chuẩn OSI 7 tầng hoặc TCP/IP 4 tầng.",
    analogy: "Giống gửi bưu phẩm: Viết thư (Data) &rarr; Bỏ phong bì ghi tên người nhận (Segment/Packet) &rarr; Dán mã bưu cục (Frame) &rarr; Lên xe tải chạy (Bits).",
    bullets: [
      "<strong>4 tầng thực tế hay dùng nhất</strong>: Tầng 7 (Ứng dụng: Web/Mail) &rarr; Tầng 4 (TCP/UDP: Cổng Port) &rarr; Tầng 3 (IP: Địa chỉ nhà) &rarr; Tầng 2 (MAC: Thẻ căn cước) &rarr; Tầng 1 (Cáp/Sóng).",
      "<strong>Đóng gói (Encapsulation)</strong>: Đi từ trên xuống dưới (Data &rarr; Segment &rarr; Packet &rarr; Frame &rarr; Bits).",
      "<strong>Mở gói (Decapsulation)</strong>: Máy nhận bóc ngược từ dưới lên trên để đọc dữ liệu."
    ],
    compare: [
      ["Tầng 2 (Frame)", "Dùng địa chỉ MAC — Switch đọc tầng này"],
      ["Tầng 3 (Packet)", "Dùng địa chỉ IP — Router đọc tầng này"],
      ["Tầng 4 (Segment)", "Dùng TCP/UDP & Port (80, 443, 22...)"]
    ],
    mustKnowCmds: ["Nhớ thứ tự PDU: Data -> Segment (L4) -> Packet (L3) -> Frame (L2) -> Bits (L1)"],
    quickCheck: {
      q: "Ở Tầng 3 (Network Layer), gói dữ liệu được gọi là gì và dùng địa chỉ nào?",
      opts: ["Packet — dùng địa chỉ IP", "Frame — dùng địa chỉ MAC", "Segment — dùng Port"],
      ans: 0,
      why: "Tầng 3 là Packet (gói tin), sử dụng địa chỉ logic IP để Router định tuyến."
    }
  },
  4: {
    oneLiner: "Tầng 1 (Physical Layer) biến số 0 và 1 thành xung điện (cáp đồng), ánh sáng (cáp quang) hoặc sóng Wi-Fi.",
    analogy: "Nếu dữ liệu là lời nói, thì Tầng 1 là chiếc loa và sợi dây dẫn âm thanh đi từ người này sang người khác.",
    bullets: [
      "<strong>Cáp đồng UTP (RJ-45)</strong>: Rẻ nhất, phổ biến nhất văn phòng, dài tối đa <strong>100 mét</strong>.",
      "<strong>Cáp thẳng vs Cáp chéo</strong>: 2 thiết bị <em>khác loại</em> (PC&ndash;Switch, Switch&ndash;Router) dùng <strong>Cáp thẳng</strong>; <em>cùng loại</em> dùng <strong>Cáp chéo</strong>.",
      "<strong>Cáp quang</strong>: <strong>Single-Mode (vàng)</strong> đi cực xa (vài chục km); <strong>Multi-Mode (xanh/cam)</strong> đi ngắn trong tòa nhà (&le;550m).",
      "<strong>Bandwidth vs Throughput</strong>: Bandwidth là tốc độ quảng cáo (1 Gbps); Throughput là tốc độ đo thực tế (luôn nhỏ hơn)."
    ],
    compare: [
      ["Cáp đồng UTP", "Tối đa 100m, dễ nhiễu điện từ, giá rẻ"],
      ["Cáp quang Fiber", "Đi xa hàng km, chống nhiễu 100%, đắt hơn"]
    ],
    mustKnowCmds: ["Chuẩn bấm dây phổ biến nhất: T568B (Trắng-Cam, Cam, Trắng-Xanh lá, Xanh dương...)"],
    quickCheck: {
      q: "Chiều dài tối đa tiêu chuẩn của 1 sợi cáp mạng đồng UTP (Cat5e/Cat6) là bao nhiêu?",
      opts: ["100 mét", "500 mét", "10 km"],
      ans: 0,
      why: "Vượt quá 100 mét tín hiệu điện trên cáp đồng bị suy hao mạnh gây mất gói tin."
    }
  },
  5: {
    oneLiner: "Máy tính chỉ hiểu số 0 và 1 (Nhị phân); địa chỉ IP dùng Thập phân/Nhị phân, còn địa chỉ MAC & IPv6 dùng Thập lục phân (Hex).",
    analogy: "Đổi Nhị phân sang Thập phân giống như 8 tờ tiền mệnh giá: 128, 64, 32, 16, 8, 4, 2, 1 — tờ nào bật (1) thì cộng lại!",
    bullets: [
      "<strong>Bảng 8 bit thần thánh</strong>: <code>128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</code> (Tổng 8 bit = 255).",
      "<strong>Mẹo đổi siêu tốc</strong>: <code>11000000</code> = 128 + 64 = <strong>192</strong>; <code>11100000</code> = 128 + 64 + 32 = <strong>224</strong>.",
      "<strong>Hệ Hex (0–9, A–F)</strong>: 1 ký tự Hex = đúng 4 bit nhị phân (<code>A=10, B=11, C=12, D=13, E=14, F=15</code>)."
    ],
    compare: [
      ["Nhị phân (Binary)", "Chỉ có 0 và 1 — dùng để chia Subnet IPv4"],
      ["Thập lục phân (Hex)", "0–9 và A–F — dùng viết MAC (48-bit) & IPv6 (128-bit)"]
    ],
    mustKnowCmds: ["Mẹo: Vào mục 🎮 Chơi & XP -> Gạt LED 8-Bit để luyện nhẩm trong 2 phút!"],
    quickCheck: {
      q: "Số nhị phân 8-bit `11000000` bằng bao nhiêu ở hệ thập phân?",
      opts: ["192 (128 + 64)", "128", "224"],
      ans: 0,
      why: "2 bit đầu bật là 128 + 64 = 192 — đây chính là số quen thuộc trong 192.168.x.x và /26!"
    }
  },
  6: {
    oneLiner: "Tầng 2 (Data Link) đóng gói dữ liệu thành Frame và điều khiển thiết bị truyền trên cùng 1 chặng dây mà không đụng độ.",
    analogy: "Giống luật đi đường trong 1 ngã tư: phải biết xe nào được đi trước (Half/Full Duplex) và kiểm tra hàng có bị móp méo khi đến nơi không (FCS).",
    bullets: [
      "<strong>2 lớp con của Tầng 2</strong>: <strong>LLC</strong> (giao tiếp với Tầng 3) và <strong>MAC</strong> (địa chỉ vật lý + kiểm tra lỗi).",
      "<strong>Half-Duplex vs Full-Duplex</strong>: Half = bộ đàm (1 người nói, 1 người nghe); Full = điện thoại (nói & nghe cùng lúc, không đụng độ).",
      "<strong>Đổi MAC ở mỗi chặng Router</strong>: Khi gói tin đi qua Router, <em>IP giữ nguyên</em> nhưng <strong>MAC nguồn/đích bị viết lại mới hoàn toàn</strong>!"
    ],
    compare: [
      ["Half-Duplex", "Chỉ gửi HOẶC nhận 1 chiều tại 1 thời điểm (Hub cũ)"],
      ["Full-Duplex", "Gửi & nhận đồng thời 2 chiều — chuẩn Switch hiện đại"]
    ],
    mustKnowCmds: ["show interfaces fa0/1 — kiểm tra tốc độ Speed & Duplex"],
    quickCheck: {
      q: "Khi gói tin đi qua một Router, địa chỉ nào bị thay đổi và địa chỉ nào giữ nguyên?",
      opts: ["MAC thay đổi, IP giữ nguyên", "IP thay đổi, MAC giữ nguyên", "Cả hai giữ nguyên"],
      ans: 0,
      why: "MAC chỉ có ý nghĩa trong 1 chặng LAN; qua mỗi Router thì Frame Layer 2 được bọc lại với MAC mới."
    }
  },
  7: {
    oneLiner: "Switch hoạt động thông minh nhờ tự học địa chỉ MAC nguồn vào bảng MAC Table (CAM) để gửi thẳng tới đúng cổng đích.",
    analogy: "Switch như anh bảo vệ chung cư: hễ thấy ai đi từ phòng 101 ra thì ghi sổ 'Anh A ở phòng 101'. Lần sau có thư cho Anh A, đưa thẳng lên phòng 101, không gọi loa cả tòa nhà!",
    bullets: [
      "<strong>Học MAC (Learning)</strong>: Switch nhìn <em>MAC Nguồn</em> của Frame đi vào cổng nào &rarr; ghi vào bảng MAC Table (lưu 300 giây).",
      "<strong>Chuyển tiếp (Forwarding)</strong>: Thấy <em>MAC Đích</em> đã có trong bảng &rarr; gửi thẳng ra đúng 1 cổng đó.",
      "<strong>Flooding (Phát tràn)</strong>: Nếu chưa biết MAC đích (hoặc là Broadcast <code>FF:FF:FF:FF:FF:FF</code>) &rarr; gửi ra <strong>tất cả các cổng trừ cổng vừa nhận</strong>."
    ],
    compare: [
      ["Unicast (Đã biết MAC)", "Gửi đúng 1 cổng duy nhất — siêu nhanh, bảo mật"],
      ["Unknown Unicast / Broadcast", "Flood ra tất cả các cổng khác trong cùng VLAN"]
    ],
    mustKnowCmds: ["show mac address-table — xem bảng địa chỉ MAC Switch đã học"],
    quickCheck: {
      q: "Switch nhận được 1 Frame có MAC đích chưa từng xuất hiện trong bảng MAC Table. Switch làm gì?",
      opts: ["Flood (gửi ra tất cả các cổng trừ cổng nhận)", "Hủy bỏ gói tin ngay lập tức", "Gửi trả lại cho máy gửi"],
      ans: 0,
      why: "Khi chưa biết MAC đích ở cổng nào, Switch thực hiện Unknown Unicast Flooding."
    }
  },
  8: {
    oneLiner: "Tầng 3 (Network Layer) gắn địa chỉ IP và dùng Router tra Bảng định tuyến (Routing Table) để đưa gói tin đi xuyên qua nhiều mạng.",
    analogy: "IP giống địa chỉ bưu điện (Tỉnh/Thành + Số nhà). Router là các trạm trung chuyển đọc tên Tỉnh/Thành để chọn đường ngắn nhất.",
    bullets: [
      "<strong>4 việc của Tầng 3</strong>: Gán địa chỉ IP, Đóng gói Packet, Định tuyến (Routing), Mở gói.",
      "<strong>IP là Connectionless &amp; Best-Effort</strong>: Gửi đi nhanh nhất có thể, không bắt tay trước, không đảm bảo không mất gói (việc đó để TCP lo).",
      "<strong>Default Gateway</strong>: Chính là IP cổng LAN của Router — cửa ngõ duy nhất để máy tính gửi gói tin ra khỏi mạng nội bộ."
    ],
    compare: [
      ["Cùng mạng (Same Subnet)", "PC gửi thẳng qua Switch, không cần qua Router"],
      ["Khác mạng (Remote Network)", "PC bắt buộc gửi tới Default Gateway (Router)"]
    ],
    mustKnowCmds: ["show ip route — xem bảng định tuyến trên Router", "route print — xem bảng định tuyến trên Windows"],
    quickCheck: {
      q: "Nếu máy tính quên cấu hình Default Gateway, điều gì xảy ra?",
      opts: ["Vẫn kết nối được máy cùng mạng LAN nhưng không ra được mạng khác/Internet", "Không bật nguồn máy tính được", "Mất luôn địa chỉ MAC"],
      ans: 0,
      why: "Default Gateway chỉ cần thiết khi gửi gói tin ra ngoài mạng cục bộ (Remote Network)."
    }
  },
  9: {
    oneLiner: "ARP giúp máy tính tìm ra địa chỉ MAC khi mới chỉ biết địa chỉ IP trong cùng mạng LAN.",
    analogy: "Bạn biết tên người nhận (IP) nhưng chưa biết mặt (MAC) &rarr; Hét to cả phòng 'Ai là 192.168.1.1 giơ tay lên!' (ARP Broadcast) &rarr; Người đó giơ tay báo mặt (ARP Reply Unicast).",
    bullets: [
      "<strong>ARP Request</strong>: Gửi <strong>Broadcast</strong> (<code>FF:FF:FF:FF:FF:FF</code>) hỏi toàn mạng LAN xem ai đang giữ IP đích.",
      "<strong>ARP Reply</strong>: Chỉ đúng máy giữ IP đó trả lời lại bằng <strong>Unicast</strong> kèm địa chỉ MAC của mình.",
      "<strong>ARP Cache</strong>: Lưu tạm cặp IP&ndash;MAC trong RAM máy tính để lần sau khỏi phải hỏi lại.",
      "<strong>Trên IPv6</strong>: Không còn ARP nữa — thay bằng giao thức <strong>NDP (Neighbor Discovery Protocol)</strong>."
    ],
    compare: [
      ["ARP Request", "Broadcast — mọi máy trong LAN đều nghe thấy"],
      ["ARP Reply", "Unicast — gửi riêng trả lời cho máy hỏi"]
    ],
    mustKnowCmds: ["arp -a — xem bảng ARP Cache trên Windows/Linux", "show arp — xem bảng ARP trên Router Cisco"],
    quickCheck: {
      q: "Gói tin ARP Request được gửi đi theo hình thức nào?",
      opts: ["Broadcast (tới tất cả máy trong cùng LAN)", "Unicast (chỉ tới 1 máy)", "Multicast"],
      ans: 0,
      why: "Vì chưa biết MAC đích nên máy gửi bắt buộc phải hỏi toàn bộ mạng LAN bằng Broadcast."
    }
  },
  10: {
    oneLiner: "Cấu hình cơ bản Router Cisco: Đặt tên, gán IP cho cổng LAN/WAN, bật cổng (`no shutdown`) và bật SSH bảo mật.",
    analogy: "Cổng Router mặc định luôn bị ĐÓNG KHÓA (shutdown) như cửa sắt kéo xuống — gán IP xong mà quên kéo cửa lên (`no shutdown`) là không có gói tin nào qua được!",
    bullets: [
      "<strong>3 bước gán IP cho cổng Router</strong>: <code>interface g0/0</code> &rarr; <code>ip address 192.168.1.1 255.255.255.0</code> &rarr; <code>no shutdown</code>.",
      "<strong>Kiểm tra sống còn</strong>: Gõ <code>show ip interface brief</code> — cả cột <strong>Status</strong> và <strong>Protocol</strong> đều phải là <code>up / up</code>!",
      "<strong>SSH thay Telnet</strong>: Luôn dùng SSH (Port 22, có mã hóa) để quản trị Router từ xa thay vì Telnet (Port 23, truyền chữ rõ)."
    ],
    compare: [
      ["Cổng Switch mặc định", "Bật sẵn (no shutdown) — cắm dây là chạy"],
      ["Cổng Router mặc định", "Tắt sẵn (administratively down) — PHẢI gõ no shutdown"]
    ],
    mustKnowCmds: ["int g0/0 -> ip address <IP> <Mask> -> no shutdown", "show ip interface brief"],
    quickCheck: {
      q: "Bạn gán IP đúng cho cổng Gi0/0 của Router, cắm cáp chặt nhưng `show ip int br` báo `administratively down`. Bạn quên lệnh gì?",
      opts: ["no shutdown", "enable", "write memory"],
      ans: 0,
      why: "Cổng Router mặc định tắt; trạng thái `administratively down` nghĩa là chưa gõ `no shutdown`."
    }
  },
  11: {
    oneLiner: "Địa chỉ IPv4 gồm 32 bit chia làm 2 phần: Phần Mạng (Network) và Phần Máy (Host) — dùng Subnet Mask để tách ranh giới.",
    analogy: "Giống số điện thoại: Mã vùng (028) là Network ID (chung cho cả khu vực), số thuê bao phía sau là Host ID (riêng cho từng máy).",
    bullets: [
      "<strong>3 địa chỉ đặc biệt trong 1 Subnet</strong>: <strong>Network ID</strong> (số đầu tiên), <strong>Broadcast</strong> (số cuối cùng), ở giữa là <strong>IP khả dụng cho PC</strong> (công thức <code>2^h - 2</code>).",
      "<strong>IP Private (miễn phí nội bộ)</strong>: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>.",
      "<strong>Chia mạng VLSM</strong>: Luôn chia cho <strong>phòng ban nhiều máy nhất trước</strong> rồi mới chia tới phòng nhỏ (WAN /30 = 2 IP)."
    ],
    compare: [
      ["/24 (255.255.255.0)", "254 máy khả dụng — mạng LAN chuẩn"],
      ["/26 (255.255.255.192)", "62 máy khả dụng — bước nhảy 64"],
      ["/30 (255.255.255.252)", "2 máy khả dụng — chuyên nối 2 Router WAN"]
    ],
    mustKnowCmds: ["Mẹo: Bấm Alt+S để mở Máy tính Subnet & VLSM xem 32 bit nhị phân trực quan!"],
    quickCheck: {
      q: "Một mạng con `/30` có bao nhiêu địa chỉ IP khả dụng để gán cho 2 đầu Router?",
      opts: ["2 địa chỉ", "4 địa chỉ", "6 địa chỉ"],
      ans: 0,
      why: "/30 còn 2 bit host -> 2^2 - 2 = 2 IP khả dụng (trừ 1 Network và 1 Broadcast)."
    }
  },
  12: {
    oneLiner: "IPv6 dài 128 bit viết bằng hệ Hex để giải quyết cạn kiệt IPv4 — có 2 quy tắc rút gọn cực dễ nhớ.",
    analogy: "Nếu IPv4 chỉ đủ cấp vài tỷ số nhà, thì IPv6 đủ cấp riêng địa chỉ IP cho từng hạt cát trên Trái Đất!",
    bullets: [
      "<strong>2 quy tắc rút gọn IPv6</strong>: 1) Bỏ các số <code>0</code> đứng đầu mỗi nhóm (<code>0db8</code> &rarr; <code>db8</code>); 2) Thay 1 chuỗi nhóm <code>0000</code> liên tiếp bằng <code>::</code> (<strong>chỉ được dùng :: đúng 1 lần!</strong>).",
      "<strong>Global Unicast (GUA)</strong>: Bắt đầu bằng <code>2000::/3</code> (thường thấy <code>2001:...</code>) — tương đương IP Public.",
      "<strong>Link-Local (LLA)</strong>: Luôn bắt đầu bằng <code>FE80::/10</code> — tự sinh trên mọi cổng IPv6 để nói chuyện trong cùng 1 dây mạng."
    ],
    compare: [
      ["2001:db8::/32 (GUA)", "Đi được ra Internet toàn cầu (Public IPv6)"],
      ["FE80::/10 (Link-Local)", "Chỉ chạy trong 1 chặng LAN, Router không chuyển tiếp ra ngoài"]
    ],
    mustKnowCmds: ["ipv6 unicast-routing — bắt buộc bật trên Router để định tuyến IPv6", "show ipv6 interface brief"],
    quickCheck: {
      q: "Trong một địa chỉ IPv6, ký hiệu rút gọn `::` được phép xuất hiện tối đa bao nhiêu lần?",
      opts: ["Đúng 1 lần duy nhất", "2 lần", "Không giới hạn"],
      ans: 0,
      why: "Nếu dùng `::` từ 2 lần trở lên sẽ không biết mỗi chỗ bị ẩn bao nhiêu nhóm số 0."
    }
  },
  13: {
    oneLiner: "ICMP là công cụ bác sĩ khám bệnh mạng: `ping` kiểm tra có thông không, còn `tracert` tìm xem gói tin bị tắc ở trạm Router nào.",
    analogy: "Ping giống gọi điện hỏi 'Alo nghe rõ không?'. Tracert giống theo dõi đơn hàng xem đang kẹt ở kho trung chuyển nào.",
    bullets: [
      "<strong>Ping (ICMP Echo Request/Reply)</strong>: Kiểm tra kết nối từ nguồn tới đích và đo độ trễ (ms).",
      "<strong>Traceroute / tracert</strong>: Tăng dần chỉ số <strong>TTL = 1, 2, 3...</strong> để buộc từng Router dọc đường báo về <em>Time Exceeded</em> &rarr; vẽ ra toàn bộ lộ trình!",
      "<strong>Ping 127.0.0.1 (Loopback)</strong>: Tự kiểm tra xem card mạng &amp; TCP/IP trên chính máy mình có bình thường không."
    ],
    compare: [
      ["ping <IP>", "Kiểm tra đích có sống và phản hồi không"],
      ["tracert / traceroute <IP>", "Chỉ rõ từng Router dọc đường để biết đứt ở chặng nào"]
    ],
    mustKnowCmds: ["ping 127.0.0.1 (test card mạng)", "ping <Gateway>", "tracert 8.8.8.8"],
    quickCheck: {
      q: "Lệnh `tracert` dựa vào trường nào trong gói IP để phát hiện từng Router trên đường đi?",
      opts: ["TTL (Time To Live)", "Địa chỉ MAC", "Port nguồn"],
      ans: 0,
      why: "Mỗi khi TTL giảm về 0, Router hủy gói tin và gửi về thông báo ICMP Time Exceeded kèm IP của nó."
    }
  },
  14: {
    oneLiner: "Tầng 4 (Transport) có 2 anh em: TCP (chậm hơn chút nhưng chắc chắn 100%) và UDP (siêu nhanh nhưng không kiểm tra mất gói).",
    analogy: "TCP giống gửi chuyển phát nhanh có ký nhận (mất hàng gửi lại). UDP giống phát sóng trực tiếp (rớt 1 giây hình bỏ qua luôn để khỏi bị trễ!).",
    bullets: [
      "<strong>TCP (Bắt tay 3 bước: SYN &rarr; SYN-ACK &rarr; ACK)</strong>: Đảm bảo đủ dữ liệu, đúng thứ tự &rarr; dùng cho <strong>Web (HTTP/HTTPS), Email, File (FTP), SSH</strong>.",
      "<strong>UDP (Không bắt tay)</strong>: Độ trễ cực thấp &rarr; dùng cho <strong>Gọi Zoom/VoIP, Game online, DNS, DHCP, Streaming</strong>.",
      "<strong>Port Number (0–65535)</strong>: Số phòng giúp máy tính biết gói tin thuộc ứng dụng nào (80=HTTP, 443=HTTPS, 22=SSH, 53=DNS)."
    ],
    compare: [
      ["TCP (Tin cậy)", "Bắt tay 3 bước, gửi lại khi mất gói — Web, SSH, Email"],
      ["UDP (Tốc độ)", "Gửi thẳng không chờ — VoIP, Zoom, DNS, DHCP"]
    ],
    mustKnowCmds: ["netstat -ano — xem các cổng TCP/UDP đang mở trên máy tính"],
    quickCheck: {
      q: "Cuộc gọi video Zoom / điện thoại VoIP ưu tiên dùng giao thức nào ở Tầng 4?",
      opts: ["UDP (nhanh, độ trễ thấp)", "TCP (chờ gửi lại gói mất)", "ARP"],
      ans: 0,
      why: "Âm thanh/hình ảnh thời gian thực cần độ trễ thấp nhất; chờ TCP gửi lại gói cũ sẽ làm giật đứng cuộc gọi."
    }
  },
  15: {
    oneLiner: "Tầng 7 (Application) là các dịch vụ mạng quen thuộc hàng ngày: Web (HTTP/HTTPS), Tên miền (DNS), Cấp IP tự động (DHCP) và Email.",
    analogy: "DHCP như lễ tân phát số phòng (IP) tự động; DNS như danh bạ điện thoại đổi tên `google.com` thành số IP; HTTP/HTTPS là trình duyệt mở trang web.",
    bullets: [
      "<strong>DHCP (Quy trình DORA)</strong>: <strong>D</strong>iscover &rarr; <strong>O</strong>ffer &rarr; <strong>R</strong>equest &rarr; <strong>A</strong>cknowledge (tự động cấp IP, Subnet Mask, Gateway, DNS).",
      "<strong>DNS (Port 53)</strong>: Đổi tên miền dễ nhớ (<code>cisco.com</code>) sang địa chỉ IP mà máy tính hiểu.",
      "<strong>HTTP (80) vs HTTPS (443)</strong>: HTTPS mã hóa toàn bộ dữ liệu bằng SSL/TLS chống nghe lén.",
      "<strong>Email</strong>: <strong>SMTP (25)</strong> để <em>gửi</em> thư đi; <strong>IMAP (143) / POP3 (110)</strong> để <em>nhận</em> thư về."
    ],
    compare: [
      ["DHCP (UDP 67/68)", "Tự động cấp IP cho máy tính (quy trình DORA)"],
      ["DNS (UDP/TCP 53)", "Dịch tên miền sang địa chỉ IP"],
      ["HTTPS (TCP 443)", "Truy cập Web an toàn có mã hóa"]
    ],
    mustKnowCmds: ["nslookup google.com — kiểm tra phân giải tên miền DNS"],
    quickCheck: {
      q: "4 bước xin cấp địa chỉ IP tự động của DHCP viết tắt là gì?",
      opts: ["DORA (Discover - Offer - Request - Ack)", "SYN - ACK - FIN", "HTTP - DNS - TCP"],
      ans: 0,
      why: "Máy tính gửi Discover -> Server Offer -> Máy Request -> Server Ack chốt cấp IP."
    }
  },
  16: {
    oneLiner: "Bảo mật mạng cơ bản: Nhận diện các kiểu tấn công phổ biến và khóa chặt Switch/Router (SSH, mật khẩu mã hóa, Port Security).",
    analogy: "Xây mạng xong mà không bảo mật giống như xây nhà đẹp nhưng không lắp khóa cửa — bất kỳ ai cắm dây mạng cũng vào được!",
    bullets: [
      "<strong>3 nhóm tấn công chính</strong>: Do thám (Reconnaissance), Chiếm quyền (Access), Làm sập dịch vụ (DoS/DDoS).",
      "<strong>Tam giác CIA</strong>: <strong>C</strong>onfidentiality (Bí mật), <strong>I</strong>ntegrity (Toàn vẹn), <strong>A</strong>vailability (Sẵn sàng).",
      "<strong>Khóa thiết bị Cisco</strong>: Dùng <code>enable secret</code> (mã hóa mạnh) thay vì <code>enable password</code>, bật <code>service password-encryption</code> và chỉ cho phép <strong>SSH</strong> (<code>transport input ssh</code>)."
    ],
    compare: [
      ["enable password", "Lưu chữ rõ — dễ bị lộ, KHÔNG nên dùng"],
      ["enable secret", "Tự động băm mã hóa — chuẩn bắt buộc khi đi làm & đi thi"]
    ],
    mustKnowCmds: ["enable secret Cisco@123", "service password-encryption", "transport input ssh"],
    quickCheck: {
      q: "Giữa `enable password` và `enable secret`, lệnh nào an toàn hơn và được ưu tiên khi cả hai cùng tồn tại?",
      opts: ["enable secret (được mã hóa và ưu tiên hơn)", "enable password", "Cả hai như nhau"],
      ans: 0,
      why: "`enable secret` tự động mã hóa mật khẩu trong running-config và luôn ghi đè `enable password`."
    }
  },
  17: {
    oneLiner: "Tổng kết ghép toàn bộ kiến thức lại: Thiết kế, vận hành, sao lưu và xử lý sự cố 1 mạng doanh nghiệp nhỏ hoàn chỉnh!",
    analogy: "Đây là bài 'tốt nghiệp' ghép PC + Switch + Router + IP + Security thành một văn phòng thực tế chạy mượt 24/7.",
    bullets: [
      "<strong>Quy trình gỡ lỗi chuẩn (Troubleshooting)</strong>: Kiểm tra từ dưới lên (Tầng 1: Đèn cáp có xanh không? &rarr; Tầng 2: Đúng VLAN chưa? &rarr; Tầng 3: Đúng IP/Gateway chưa? &rarr; Tầng 7: DNS/Firewall?).",
      "<strong>Bộ 4 lệnh Show thần thánh</strong>: <code>sh ip int br</code>, <code>sh ip route</code>, <code>sh run</code>, <code>sh version</code>.",
      "<strong>Sao lưu dự phòng</strong>: Luôn backup file cấu hình Router/Switch ra máy chủ TFTP hoặc file text để khôi phục trong 5 phút nếu thiết bị hỏng."
    ],
    compare: [
      ["Bottom-Up Troubleshooting", "Kiểm tra từ Cáp/Đèn (L1) lên dần tới Ứng dụng (L7) — nhanh nhất cho người mới"],
      ["Divide-and-Conquer", "Bắt đầu test ngay ở Tầng 3 bằng `ping` rồi khoanh vùng lên/xuống"]
    ],
    mustKnowCmds: ["show ip interface brief", "show ip route", "show running-config", "ping & tracert"],
    quickCheck: {
      q: "Khi nhân viên báo 'Không vào được mạng', bước đầu tiên nhanh nhất theo phương pháp Bottom-Up là gì?",
      opts: ["Kiểm tra dây cáp & đèn tín hiệu cổng mạng (Layer 1)", "Cài lại hệ điều hành Windows", "Đổi Router mới"],
      ans: 0,
      why: "Rất nhiều sự cố mạng ngoài đời thực chỉ đơn giản là lỏng dây cáp mạng hoặc tắt Wi-Fi (Layer 1)!"
    }
  }
};
