// Ngân hàng 16 tình huống luyện nói cả câu hoàn chỉnh cho Kiểm soát viên Không lưu (ATC)
// Chia theo 4 vị trí: Ground/Delivery, Tower (TWR), Approach (APP), Area Control (ACC)
// Mỗi câu chia thành các khối công thức chuẩn ICAO Doc 4444 / Doc 9432 để luyện nói mượt theo cụm nhịp (Information Groups).

window.ATC_SENTENCE_SCENARIOS = [
  // ==================== GROUND / DELIVERY ====================
  {
    id: 'gnd-1',
    pos: 'GND',
    posName: 'Delivery / Ground',
    title: 'Cấp huấn lệnh đường dài (En-route Clearance)',
    rawBrief: 'Callsign: HVN214 | Đài: Noi Bai Delivery | Điểm đến: Tan Son Nhat | Đường bay: SID NOPAR 1A | Mực bay đầu: FL 180 | Squawk: 4215',
    chunks: [
      { role: 'CALLSIGN', text: 'Vietnam 214', vi: 'Gọi tàu bay' },
      { role: 'STATION', text: 'Noi Bai Delivery', vi: 'Tên đài ATC' },
      { role: 'CLEARANCE', text: 'cleared to Tan Son Nhat via NOPAR One Alpha departure', vi: 'Huấn lệnh đường bay & SID' },
      { role: 'PARAMS', text: 'climb and maintain Flight Level 180, squawk 4215', vi: 'Mực bay đầu & mã phát đáp' }
    ],
    fullText: 'Vietnam 214, Noi Bai Delivery, cleared to Tan Son Nhat via NOPAR One Alpha departure, climb and maintain Flight Level 180, squawk 4215.',
    hearback: {
      pilotReadback: 'Cleared to Tan Son Nhat via NOPAR One Alpha, climb Flight Level 180, Vietnam 214.',
      errorReason: 'Phi công đọc thiếu mã phát đáp Squawk 4215 (bắt buộc phải readback).',
      correction: 'Vietnam 214, confirm squawk 4215.'
    }
  },
  {
    id: 'gnd-2',
    pos: 'GND',
    posName: 'Delivery / Ground',
    title: 'Cấp phép đẩy lùi & nổ máy (Pushback & Start-up)',
    rawBrief: 'Callsign: VJC120 | Đài: Tan Son Nhat Ground | Lệnh: Đẩy lùi & nổ máy | Hướng mũi: Quay mặt hướng Đông | Khí áp: QNH 1011',
    chunks: [
      { role: 'CALLSIGN', text: 'VietJet 120', vi: 'Gọi tàu bay' },
      { role: 'STATION', text: 'Tan Son Nhat Ground', vi: 'Tên đài ATC' },
      { role: 'CLEARANCE', text: 'push back and start-up approved, facing East', vi: 'Cho phép đẩy lùi, nổ máy & hướng mũi' },
      { role: 'INFO', text: 'QNH 1011', vi: 'Khí áp sân bay' }
    ],
    fullText: 'VietJet 120, Tan Son Nhat Ground, push back and start-up approved, facing East, QNH 1011.',
    hearback: {
      pilotReadback: 'Push back and start-up approved, facing West, QNH 1011, VietJet 120.',
      errorReason: 'Phi công đọc nhầm hướng mũi tàu bay (East thành West) — dễ gây va chạm trên sân đỗ!',
      correction: 'Negative, VietJet 120, facing East, I say again, facing East.'
    }
  },
  {
    id: 'gnd-3',
    pos: 'GND',
    posName: 'Delivery / Ground',
    title: 'Cấp huấn lệnh lăn & dừng chờ trước đường băng',
    rawBrief: 'Callsign: BAV206 | Lộ trình: Đường lăn S1 và W2 | Điểm đến: Điểm chờ A đường băng 25R | Giới hạn: Dừng chờ trước RWY 25R | QNH: 1012',
    chunks: [
      { role: 'CALLSIGN', text: 'Bamboo 206', vi: 'Gọi tàu bay' },
      { role: 'INFO', text: 'QNH 1012', vi: 'Khí áp QNH' },
      { role: 'CLEARANCE', text: 'taxi to holding point Alpha runway 25R via Sierra One and Whiskey Two', vi: 'Lộ trình lăn cụ thể' },
      { role: 'CONDITION', text: 'hold short of runway 25R', vi: 'Giới hạn cấm xâm nhập đường băng' }
    ],
    fullText: 'Bamboo 206, QNH 1012, taxi to holding point Alpha runway 25R via Sierra One and Whiskey Two, hold short of runway 25R.',
    hearback: {
      pilotReadback: 'QNH 1012, taxi to runway 25R via Sierra One, Bamboo 206.',
      errorReason: 'Phi công bỏ sót cụm "hold short of runway 25R" và thiếu đường lăn Whiskey Two.',
      correction: 'Bamboo 206, hold short of runway 25R, via Sierra One and Whiskey Two, read back hold short.'
    }
  },
  {
    id: 'gnd-4',
    pos: 'GND',
    posName: 'Delivery / Ground',
    title: 'Cấp phép lăn vào bãi đỗ sau hạ cánh',
    rawBrief: 'Callsign: HVN248 | Vị trí: Thoát đường băng qua N3 | Lệnh: Lăn về bãi đỗ số 18 qua N và A | Lưu ý: Nhường đường cho Airbus 321 từ bên phải',
    chunks: [
      { role: 'CALLSIGN', text: 'Vietnam 248', vi: 'Gọi tàu bay' },
      { role: 'CLEARANCE', text: 'taxi to stand 18 via taxiways November and Alpha', vi: 'Hướng dẫn lăn về bãi đỗ' },
      { role: 'CONDITION', text: 'give way to the Airbus 321 passing from your right', vi: 'Nhường đường tránh xung đột' }
    ],
    fullText: 'Vietnam 248, taxi to stand 18 via taxiways November and Alpha, give way to the Airbus 321 passing from your right.',
    hearback: {
      pilotReadback: 'Taxi to stand 18 via November and Alpha, Vietnam 248.',
      errorReason: 'Phi công không xác nhận lệnh nhường đường (give way) cho tàu bay bên phải.',
      correction: 'Vietnam 248, confirm giving way to the Airbus 321 from your right.'
    }
  },

  // ==================== TOWER (TWR) ====================
  {
    id: 'twr-1',
    pos: 'TWR',
    posName: 'Tower (TWR)',
    title: 'Lên đường băng chờ cất cánh (Line up and wait)',
    rawBrief: 'Callsign: PIC512 | Đài: Da Nang Tower | Đường băng: 35L | Lý do: Tàu bay trước đang thoát đường băng',
    chunks: [
      { role: 'CALLSIGN', text: 'Pacific 512', vi: 'Gọi tàu bay' },
      { role: 'STATION', text: 'Da Nang Tower', vi: 'Tên đài ATC' },
      { role: 'INFO', text: 'traffic vacating runway', vi: 'Thông tin tàu bay trước' },
      { role: 'CLEARANCE', text: 'line up and wait runway 35L', vi: 'Lên đường băng chờ' }
    ],
    fullText: 'Pacific 512, Da Nang Tower, traffic vacating runway, line up and wait runway 35L.',
    hearback: {
      pilotReadback: 'Cleared for take-off runway 35L, Pacific 512.',
      errorReason: 'CỰC NGUY HIỂM: Phi công nghe nhầm "line up and wait" thành "cleared for take-off"!',
      correction: 'Negative, Pacific 512, hold position, line up and wait only, NOT cleared for take-off!'
    }
  },
  {
    id: 'twr-2',
    pos: 'TWR',
    posName: 'Tower (TWR)',
    title: 'Cấp phép cất cánh (Take-off Clearance)',
    rawBrief: 'Callsign: HVN214 | Đài: Tan Son Nhat Tower | Gió: 240° 8 knots | Đường băng: 25R | Yêu cầu: Báo cáo khi rời đất',
    chunks: [
      { role: 'CALLSIGN', text: 'Vietnam 214', vi: 'Gọi tàu bay' },
      { role: 'STATION', text: 'Tan Son Nhat Tower', vi: 'Tên đài ATC' },
      { role: 'INFO', text: 'surface wind 240 degrees 8 knots', vi: 'Thông số gió bề mặt' },
      { role: 'CLEARANCE', text: 'runway 25R cleared for take-off', vi: 'Huấn lệnh cất cánh' },
      { role: 'CONDITION', text: 'report airborne', vi: 'Yêu cầu báo cáo' }
    ],
    fullText: 'Vietnam 214, Tan Son Nhat Tower, surface wind 240 degrees 8 knots, runway 25R cleared for take-off, report airborne.',
    hearback: {
      pilotReadback: 'Wind 240 degrees 8 knots, cleared for take-off runway 25L, Vietnam 214.',
      errorReason: 'Phi công đọc nhầm đường băng 25R thành 25L.',
      correction: 'Negative, Vietnam 214, runway 25R, I say again, runway 25R cleared for take-off.'
    }
  },
  {
    id: 'twr-3',
    pos: 'TWR',
    posName: 'Tower (TWR)',
    title: 'Hủy cất cánh khẩn cấp (Cancel Take-off)',
    rawBrief: 'Callsign: VJC305 | Tình huống: Xe bảo dưỡng xâm nhập đường băng 11R | Lệnh: Dừng ngay lập tức',
    chunks: [
      { role: 'CALLSIGN', text: 'VietJet 305', vi: 'Gọi tàu bay (nhắc lại nếu gấp)' },
      { role: 'CLEARANCE', text: 'stop immediately, cancel take-off', vi: 'Lệnh hủy cất cánh khẩn' },
      { role: 'INFO', text: 'I say again, stop immediately, vehicle on the runway', vi: 'Nhấn mạnh lý do an toàn' }
    ],
    fullText: 'VietJet 305, stop immediately, cancel take-off, I say again, stop immediately, vehicle on the runway.',
    hearback: {
      pilotReadback: 'Stopping, VietJet 305.',
      errorReason: 'Phi công đã xác nhận dừng đúng; KSV cần theo dõi tàu bay giảm tốc an toàn và hỏi ý định lăn về bãi đỗ.',
      correction: 'VietJet 305, roger, advise when able to vacate.'
    }
  },
  {
    id: 'twr-4',
    pos: 'TWR',
    posName: 'Tower (TWR)',
    title: 'Cấp phép hạ cánh có gió giật (Landing Clearance)',
    rawBrief: 'Callsign: BAV118 | Gió: 170° 18 knots giật 26 knots | Đường băng: 07 | Sau hạ cánh: Thoát phải về đường lăn Alpha',
    chunks: [
      { role: 'CALLSIGN', text: 'Bamboo 118', vi: 'Gọi tàu bay' },
      { role: 'INFO', text: 'wind 170 degrees 18 knots gusting 26 knots', vi: 'Gió mặt đất kèm gió giật' },
      { role: 'CLEARANCE', text: 'runway 07 cleared to land', vi: 'Huấn lệnh hạ cánh' },
      { role: 'CONDITION', text: 'vacate right onto taxiway Alpha', vi: 'Hướng dẫn thoát đường băng' }
    ],
    fullText: 'Bamboo 118, wind 170 degrees 18 knots gusting 26 knots, runway 07 cleared to land, vacate right onto taxiway Alpha.',
    hearback: {
      pilotReadback: 'Cleared to land runway 07, Bamboo 118.',
      errorReason: 'Readback phần hạ cánh hợp lệ; chú ý nhắc nếu cần thoát sớm vì tàu bay sau đang tiếp cận.',
      correction: 'Bamboo 118, roger, vacate right onto Alpha when able.'
    }
  },

  // ==================== APPROACH (APP) ====================
  {
    id: 'app-1',
    pos: 'APP',
    posName: 'Approach (APP)',
    title: 'Cấp Radar Vector & Hạ độ cao tiếp cận',
    rawBrief: 'Callsign: HVN255 | Đài: Tan Son Nhat Approach | Hướng: Rẽ trái heading 090 | Độ cao: Hạ xuống 3,000 feet | QNH: 1011',
    chunks: [
      { role: 'CALLSIGN', text: 'Vietnam 255', vi: 'Gọi tàu bay' },
      { role: 'STATION', text: 'Tan Son Nhat Approach', vi: 'Tên đài ATC' },
      { role: 'CLEARANCE', text: 'turn left heading 090', vi: 'Lệnh hướng bay radar' },
      { role: 'PARAMS', text: 'descend to altitude 3,000 feet, QNH 1011', vi: 'Mực hạ độ cao & QNH' }
    ],
    fullText: 'Vietnam 255, Tan Son Nhat Approach, turn left heading 090, descend to altitude 3,000 feet, QNH 1011.',
    hearback: {
      pilotReadback: 'Left heading 090, descend to 3,000 feet, QNH 1010, Vietnam 255.',
      errorReason: 'Phi công đọc sai QNH (1011 thành 1010) — sai QNH làm lệch độ cao hạ cánh!',
      correction: 'Negative, Vietnam 255, QNH 1011, I say again, QNH 1011.'
    }
  },
  {
    id: 'app-2',
    pos: 'APP',
    posName: 'Approach (APP)',
    title: 'Cấp phép tiếp cận ILS & Chuyển sang Tower',
    rawBrief: 'Callsign: VJC402 | Vị trí: 10 dặm cuối | Lệnh: Tiếp cận ILS đường băng 25R | Báo cáo: Thiết lập tia định hướng (established) & liên hệ Tower 118.100',
    chunks: [
      { role: 'CALLSIGN', text: 'VietJet 402', vi: 'Gọi tàu bay' },
      { role: 'INFO', text: '10 miles from touchdown', vi: 'Cự ly hiện tại' },
      { role: 'CLEARANCE', text: 'cleared ILS approach runway 25R', vi: 'Cấp phép tiếp cận ILS' },
      { role: 'CONDITION', text: 'report established, contact Tower 118.100', vi: 'Báo cáo & chuyển đài TWR' }
    ],
    fullText: 'VietJet 402, 10 miles from touchdown, cleared ILS approach runway 25R, report established, contact Tower 118.100.',
    hearback: {
      pilotReadback: 'Cleared ILS approach runway 25R, contacting Tower 118.500, VietJet 402.',
      errorReason: 'Phi công đọc nhầm tần số Tower (118.100 thành 118.500) — sẽ bị mất liên lạc với Tower!',
      correction: 'Negative, VietJet 402, contact Tower on 118.100, I say again, 118.100.'
    }
  },
  {
    id: 'app-3',
    pos: 'APP',
    posName: 'Approach (APP)',
    title: 'Cho tàu bay vào vòng chờ (Holding Pattern)',
    rawBrief: 'Callsign: BAV312 | Lý do: Thời tiết xấu / chờ giãn cách | Điểm chờ: BITIS | Độ cao: Duy trì 5,000 feet | Dự kiến tiếp cận lúc: 03:25 UTC',
    chunks: [
      { role: 'CALLSIGN', text: 'Bamboo 312', vi: 'Gọi tàu bay' },
      { role: 'CLEARANCE', text: 'hold at BITIS as published', vi: 'Lệnh vào vòng chờ tại điểm mốc' },
      { role: 'PARAMS', text: 'maintain 5,000 feet, QNH 1012', vi: 'Độ cao duy trì trong vòng chờ' },
      { role: 'CONDITION', text: 'expect further clearance at 0325', vi: 'Giờ dự kiến cấp huấn lệnh tiếp' }
    ],
    fullText: 'Bamboo 312, hold at BITIS as published, maintain 5,000 feet, QNH 1012, expect further clearance at 0325.',
    hearback: {
      pilotReadback: 'Hold at BITIS, maintain 6,000 feet, expect clearance 0325, Bamboo 312.',
      errorReason: 'Phi công đọc nhầm độ cao chờ (5,000 ft thành 6,000 ft) — nguy cơ mất phân cách cao!',
      correction: 'Negative, Bamboo 312, maintain 5,000 feet, I say again, 5,000 feet.'
    }
  },
  {
    id: 'app-4',
    pos: 'APP',
    posName: 'Approach (APP)',
    title: 'Điều chỉnh tốc độ để giữ phân cách (Speed Control)',
    rawBrief: 'Callsign: HVN218 | Lệnh: Giảm tốc độ xuống 180 knots | Lý do: Giữ giãn cách với tàu bay phía trước | Báo cáo: Khi đạt tốc độ',
    chunks: [
      { role: 'CALLSIGN', text: 'Vietnam 218', vi: 'Gọi tàu bay' },
      { role: 'INFO', text: 'for spacing with preceding traffic', vi: 'Lý do điều chỉnh tốc độ' },
      { role: 'CLEARANCE', text: 'reduce speed to 180 knots', vi: 'Huấn lệnh tốc độ' },
      { role: 'CONDITION', text: 'report reaching', vi: 'Báo cáo khi đạt' }
    ],
    fullText: 'Vietnam 218, for spacing with preceding traffic, reduce speed to 180 knots, report reaching.',
    hearback: {
      pilotReadback: 'Reducing to 210 knots, Vietnam 218.',
      errorReason: 'Phi công đọc nhầm tốc độ yêu cầu (180 knots thành 210 knots) — sẽ rút ngắn khoảng cách với tàu bay trước!',
      correction: 'Negative, Vietnam 218, reduce speed to 180 knots, I say again, 180 knots.'
    }
  },

  // ==================== AREA CONTROL (ACC) ====================
  {
    id: 'acc-1',
    pos: 'ACC',
    posName: 'Area Control (ACC)',
    title: 'Cấp mực bay đường dài & Đường bay tắt (Direct Routing)',
    rawBrief: 'Callsign: HVN210 | Đài: Ho Chi Minh Control | Đường bay: Bay thẳng tới điểm BMT | Mực bay: Lấy độ cao và duy trì FL 350',
    chunks: [
      { role: 'CALLSIGN', text: 'Vietnam 210', vi: 'Gọi tàu bay' },
      { role: 'STATION', text: 'Ho Chi Minh Control', vi: 'Tên đài ACC' },
      { role: 'CLEARANCE', text: 'cleared direct to BMT', vi: 'Cấp bay thẳng điểm báo cáo' },
      { role: 'PARAMS', text: 'climb and maintain Flight Level 350', vi: 'Mực bay đường dài' }
    ],
    fullText: 'Vietnam 210, Ho Chi Minh Control, cleared direct to BMT, climb and maintain Flight Level 350.',
    hearback: {
      pilotReadback: 'Cleared direct to BMT, climb Flight Level 330, Vietnam 210.',
      errorReason: 'Phi công đọc sai mực bay (FL 350 thành FL 330) — sai mực bay ngược chiều cực kỳ nguy hiểm!',
      correction: 'Negative, Vietnam 210, climb and maintain Flight Level 350, I say again, Flight Level 350.'
    }
  },
  {
    id: 'acc-2',
    pos: 'ACC',
    posName: 'Area Control (ACC)',
    title: 'Bàn giao tần số sang phân khu kế tiếp (Handover)',
    rawBrief: 'Callsign: VJC882 | Vị trí: Qua điểm AC | Lệnh: Duy trì FL 340 | Chuyển sang: Ha Noi Control tần số 125.500',
    chunks: [
      { role: 'CALLSIGN', text: 'VietJet 882', vi: 'Gọi tàu bay' },
      { role: 'PARAMS', text: 'maintain Flight Level 340', vi: 'Xác nhận mực bay duy trì' },
      { role: 'CONDITION', text: 'contact Ha Noi Control 125.500', vi: 'Chuyển tần số đài kế tiếp' }
    ],
    fullText: 'VietJet 882, maintain Flight Level 340, contact Ha Noi Control 125.500.',
    hearback: {
      pilotReadback: 'Maintaining Flight Level 340, VietJet 882.',
      errorReason: 'Phi công quên đọc lại tần số 125.500 trước khi chuyển kênh.',
      correction: 'VietJet 882, confirm frequency 125.500.'
    }
  },
  {
    id: 'acc-3',
    pos: 'ACC',
    posName: 'Area Control (ACC)',
    title: 'Cảnh báo tránh vùng dông bão (Weather Deviation)',
    rawBrief: 'Callsign: BAV502 | Yêu cầu: Tránh mây CB bên phải | Lệnh: Cho phép lệch phải 15 dặm khỏi đường bay | Sau khi qua: Báo cáo quay lại đường bay',
    chunks: [
      { role: 'CALLSIGN', text: 'Bamboo 502', vi: 'Gọi tàu bay' },
      { role: 'CLEARANCE', text: 'approved deviation up to 15 miles right of track for weather', vi: 'Cho phép bay tránh thời tiết' },
      { role: 'CONDITION', text: 'report clear of weather and resuming own navigation', vi: 'Báo cáo khi qua vùng dông' }
    ],
    fullText: 'Bamboo 502, approved deviation up to 15 miles right of track for weather, report clear of weather and resuming own navigation.',
    hearback: {
      pilotReadback: 'Deviation 15 miles left of track approved, Bamboo 502.',
      errorReason: 'Phi công đọc nhầm hướng lệch (right thành left) — có thể đi vào không phận có tàu bay khác!',
      correction: 'Negative, Bamboo 502, deviation right of track, I say again, right of track.'
    }
  },
  {
    id: 'acc-4',
    pos: 'ACC',
    posName: 'Area Control (ACC)',
    title: 'Xử lý tàu bay giảm áp khẩn cấp (Emergency Descent)',
    rawBrief: 'Callsign: Kite 63 | Tình huống: Rõ giảm áp khoang | Lệnh: Cho phép hạ xuống FL 100 | Mã: Squawk 7700 | Yêu cầu: Báo cáo khi đạt và ý định',
    chunks: [
      { role: 'CALLSIGN', text: 'Kite 63', vi: 'Gọi tàu bay' },
      { role: 'INFO', text: 'understand you are depressurized', vi: 'Xác nhận tình trạng khẩn nguy' },
      { role: 'CLEARANCE', text: 'cleared to Flight Level 100, squawk 7700', vi: 'Cấp mực bay an toàn & mã 7700' },
      { role: 'CONDITION', text: 'report reaching and say intentions', vi: 'Báo cáo đạt mực bay & kế hoạch' }
    ],
    fullText: 'Kite 63, understand you are depressurized, cleared to Flight Level 100, squawk 7700, report reaching and say intentions.',
    hearback: {
      pilotReadback: 'Cleared to Flight Level 100, squawk 7700, Kite 63.',
      errorReason: 'Phi công đã readback đúng mực bay và Squawk; KSV tiếp tục giữ liên lạc chờ báo cáo ý định.',
      correction: 'Kite 63, roger, medical and crash services on standby.'
    }
  }
];
