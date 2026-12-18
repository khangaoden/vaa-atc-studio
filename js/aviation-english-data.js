// Bộ dữ liệu trích xuất theo 12 Units từ giáo trình Aviation English (For ICAO Compliance)
// Phục vụ học từ vựng, cụm câu chức năng, luyện nghe đối thoại ATC-Pilot và trắc nghiệm ôn tập trên laptop.

window.AVIATION_UNITS = [
  {
    id: 1,
    code: 'UNIT 1',
    title: 'Runway Incursion',
    titleVi: 'Xâm nhập đường băng',
    focus: 'Tránh hiểu nhầm liên lạc, bố trí sân bay, bảng chữ cái ICAO & hoạt động mặt đất',
    vocab: [
      { term: 'runway incursion', en: 'Unauthorized presence of an aircraft, vehicle or person on a runway', vi: 'Sự xâm nhập đường băng trái phép', ex: 'Miscommunication is a leading factor in runway incursions.' },
      { term: 'hotspot', en: 'A point on an aerodrome where there is danger of runway incursion', vi: 'Điểm nóng / điểm dễ xảy ra xung đột trên sân bay', ex: 'Taxiway E is a known hotspot when approaching runway 22R.' },
      { term: 'holding position', en: 'A designated point where aircraft or vehicles must stop short of a runway', vi: 'Vị trí dừng chờ trước đường băng', ex: 'Hold short of runway 23R at holding position Kilo.' },
      { term: 'blast fence', en: 'A barrier that protects an area from the force of jet engines', vi: 'Tường chắn luồng phản lực', ex: 'The blast fence blocks the pilot’s view of the runway end.' },
      { term: 'signage', en: 'Signs with letters, numbers and symbols guiding pilots on the ground', vi: 'Hệ thống biển báo sân bay', ex: 'The signage at the intersection was confusing in fog.' },
      { term: 'pavement markings', en: 'Lines and letters painted on the surface of runways and taxiways', vi: 'Vạch sơn kẻ trên mặt đường băng/đường lăn', ex: 'Watch the pavement markings before crossing the active runway.' },
      { term: 'intersection', en: 'A place where two runways, taxiways or roads cross', vi: 'Giao lộ / điểm giao cắt đường lăn – đường băng', ex: 'Turn right at the intersection with taxiway Hotel.' },
      { term: 'touch down', en: 'To make contact with the runway when landing', vi: 'Chạm bánh xuống đường băng khi hạ cánh', ex: 'There is a Boeing 767 touching down on runway 27R.' },
      { term: 'push back', en: 'To move an aircraft backwards away from the terminal gate using a tug', vi: 'Đẩy lùi tàu bay khỏi vị trí đỗ', ex: 'Request push back and start-up from gate 12.' },
      { term: 'roll for take-off', en: 'To accelerate along the runway for take-off', vi: 'Chạy đà cất cánh', ex: 'The aircraft is rolling for take-off on runway 27L.' }
    ],
    phrases: [
      { phrase: 'Hold your position!', usage: 'Lệnh khẩn yêu cầu dừng ngay lập tức trên mặt đất', vi: 'Giữ nguyên vị trí!' },
      { phrase: 'Hold short of runway 23R.', usage: 'Cấm cắt qua hoặc đi vào đường băng 23R', vi: 'Dừng chờ trước đường băng 23R.' },
      { phrase: 'Cross runway 16, join taxiway NT.', usage: 'Cấp huấn lệnh cắt qua đường băng không hoạt động', vi: 'Cắt qua đường băng 16, nhập vào đường lăn NT.' },
      { phrase: 'Say your position.', usage: 'KSV hỏi vị trí hiện tại của tàu bay khi sương mù/khuất tầm nhìn', vi: 'Báo cáo vị trí của anh.' },
      { phrase: 'Wait for complete aircraft identification.', usage: 'Nguyên tắc an toàn liên lạc R/T', vi: 'Chờ phi công đọc đủ callsign trước khi hành động.' }
    ],
    scenario: {
      title: 'Tàu bay đi nhầm đường lăn trong sương mù (Script 05)',
      callsign: 'MC798',
      position: 'Tower / Ground',
      lines: [
        { role: 'ATC', text: 'MC798, thank you. Taxi to the ramp via taxiways N and T. Report crossing runway 16.' },
        { role: 'PILOT', text: 'Roger. N, T and report crossing 16, MC798.' },
        { role: 'PILOT', text: 'NT on the opposite side. We are approaching Kilo here... oh... there is somebody taking off!' },
        { role: 'ATC', text: 'MC798, you should not be near K. Hold your position!' },
        { role: 'PILOT', text: 'Tower, this is MC798. We are on runway 23R at the intersection of 16.' },
        { role: 'ATC', text: 'MC798, 23R is not an active runway. Turn right at K and hold short of runway 23R.' }
      ]
    },
    quiz: [
      { q: 'Thuật ngữ nào chỉ điểm có nguy cơ cao xảy ra xâm nhập đường băng trên sân bay?', opts: ['Blast fence', 'Hotspot', 'Apron', 'Touchdown zone'], ans: 1, exp: 'Hotspot là điểm trên khu bay có nguy cơ xảy ra runway incursion cao.' },
      { q: 'Khi KSV nói "Hold short of runway 25R", phi công phải làm gì?', opts: ['Chạy đà cất cánh ngay', 'Dừng lại trước đường băng 25R, không xâm nhập', 'Cắt qua đường băng thật nhanh', 'Quay đầu về sân đỗ'], ans: 1, exp: '"Hold short of..." là lệnh dừng chờ trước giới hạn quy định.' },
      { q: 'Theo báo cáo an toàn trong Unit 1, sai sót giao tiếp liên quan đến khoảng bao nhiêu phần trăm lỗi khai thác?', opts: ['Khoảng 20%', 'Khoảng 40%', 'Hơn 70%', '100%'], ans: 2, exp: 'Unit 1 nêu báo cáo chỉ ra miscommunication là yếu tố trong hơn 70% các lỗi khai thác.' }
    ]
  },
  {
    id: 2,
    code: 'UNIT 2',
    title: 'Lost',
    titleVi: 'Tàu bay bị lạc',
    focus: 'Điều hướng, từ viết tắt hàng không, tọa độ, địa hình & xác nhận/phủ nhận',
    vocab: [
      { term: 'endurance', en: 'The longest time an aircraft is able to fly without stopping', vi: 'Thời gian bay tối đa còn lại theo lượng nhiên liệu', ex: 'Endurance is approximately one hour and thirty minutes.' },
      { term: 'fix', en: 'A geographical position in space, usually on a flight plan', vi: 'Điểm định vị dẫn đường trên đường bay', ex: 'Using NDBs, he navigated to the fix of Ono-I-Lau.' },
      { term: 'track', en: 'The actual path over the ground that an aircraft follows', vi: 'Đường bay thực tế chiếu xuống mặt đất', ex: 'Draw the pilot’s track on the topographical map.' },
      { term: 'AGL', en: 'Above Ground Level', vi: 'Độ cao so với mặt đất', ex: 'Altitude is 1,500 feet AGL.' },
      { term: 'DTG', en: 'Distance To Go', vi: 'Cự ly còn lại tới điểm đích', ex: 'Check DTG to the nearest diversion airfield.' },
      { term: 'FAF', en: 'Final Approach Fix', vi: 'Điểm mốc tiếp cận cuối', ex: 'Report passing the FAF.' },
      { term: 'TOGA', en: 'Take-Off / Go-Around', vi: 'Chế độ công suất cất cánh / bay vòng lại', ex: 'Select TOGA thrust for go-around.' },
      { term: 'ZFW', en: 'Zero Fuel Weight', vi: 'Trọng lượng không nhiên liệu của tàu bay', ex: 'Verify ZFW before calculating fuel load.' },
      { term: 'built-up area', en: 'An area with many buildings such as a town or city', vi: 'Khu dân cư / khu vực có nhiều nhà cửa', ex: 'I can see a built-up area ahead and a lake at one o’clock.' },
      { term: 'reservoir', en: 'An artificial lake used for storing water', vi: 'Hồ chứa nước nhân tạo (có đập)', ex: 'There is a reservoir just south-east of the valley.' }
    ],
    phrases: [
      { phrase: 'Affirm.', usage: 'Xác nhận "Đúng / Có" trong liên lạc chuẩn ICAO (tránh nói Yes)', vi: 'Đúng vậy / Xác nhận.' },
      { phrase: 'Negative.', usage: 'Phủ nhận "Không / Sai" trong liên lạc chuẩn ICAO', vi: 'Không phải / Không.' },
      { phrase: 'Confirm that you can see a road.', usage: 'KSV yêu cầu phi công xác nhận dấu hiệu địa hình', vi: 'Xác nhận anh có nhìn thấy một con đường không.' },
      { phrase: 'Squawk 7700 on your transponder.', usage: 'Mã phát đáp khẩn nguy chung trên radar thứ cấp', vi: 'Đặt mã phát đáp 7700.' },
      { phrase: 'State fuel on board and persons on board.', usage: 'Câu hỏi bắt buộc của KSV khi tàu bay báo khẩn nguy', vi: 'Báo cáo lượng nhiên liệu còn lại và số người trên tàu bay.' }
    ],
    scenario: {
      title: 'Tàu bay Beech Baron mất định hướng trong điều kiện IMC (Script 13-14)',
      callsign: 'TJB',
      position: 'Approach / Area Control',
      lines: [
        { role: 'PILOT', text: 'MAYDAY, MAYDAY, MAYDAY. TJB. We are lost. Last known position was 15 miles south-east of CELRA VOR.' },
        { role: 'ATC', text: 'TJB. Roger mayday. Squawk 7700 on your transponder. Confirm aircraft type, altitude and speed.' },
        { role: 'PILOT', text: 'Squawking 7700. Beech Baron, altitude 3,000, speed 110, fuel 780 lb, 8 persons on board.' },
        { role: 'ATC', text: 'TJB. Can you fly into VFR? Confirm that you can see a road.' },
        { role: 'PILOT', text: 'Affirm. I can see a road and a communications mast at 12 o’clock, about 4 miles.' },
        { role: 'ATC', text: 'TJB. Turn hard left and make a 180 turn, heading 265. Expedite.' }
      ]
    },
    quiz: [
      { q: 'Từ viết tắt FAF trong hàng không có nghĩa là gì?', opts: ['Final Airway Fix', 'Final Approach Fix', 'Flight Altitude Factor', 'Fuel After Flight'], ans: 1, exp: 'FAF = Final Approach Fix (Điểm mốc tiếp cận cuối).' },
      { q: 'Mã Squawk dùng cho tình huống khẩn nguy (Emergency) là số nào?', opts: ['7500', '7600', '7700', '2000'], ans: 2, exp: '7700 là mã khẩn nguy chung (7500 là không tặc, 7600 là mất liên lạc).' },
      { q: 'Khi phi công muốn trả lời "Không đúng" theo chuẩn ICAO, từ nào đúng nhất?', opts: ['No sir', 'Negative', 'Disaffirm', 'Wrong'], ans: 1, exp: 'Chuẩn ICAO dùng "Affirm" (Đúng) và "Negative" (Không).' }
    ]
  },
  {
    id: 3,
    code: 'UNIT 3',
    title: 'Technology',
    titleVi: 'Công nghệ buồng lái & Liên lạc dữ liệu',
    focus: 'Datalink (CPDLC), hệ thống điều khiển fly-by-wire, mất điện buồng lái',
    vocab: [
      { term: 'Datalink', en: 'System sending routine ATC clearances as text messages instead of voice', vi: 'Hệ thống truyền dữ liệu tin nhắn giữa ATC và phi công', ex: 'Datalink reduces voice frequency congestion.' },
      { term: 'congestion', en: 'A situation where too many users crowd a radio frequency', vi: 'Tình trạng nghẽn tần số liên lạc', ex: 'Using Datalink helps relieve frequency congestion.' },
      { term: 'heads-down time', en: 'Time pilots spend looking down to read or type messages', vi: 'Thời gian phi công phải cúi nhìn màn hình/thiết bị', ex: 'In an emergency, crew cannot afford excessive heads-down time.' },
      { term: 'fly-by-wire', en: 'Flight control system where computer signals replace mechanical linkages', vi: 'Hệ thống điều khiển bay bằng tín hiệu điện tử', ex: 'Both the A320 and B777 use fly-by-wire technology.' },
      { term: 'override function', en: 'A system allowing the pilot to bypass built-in computer limits', vi: 'Chức năng ghi đè (cho phép phi công vượt giới hạn tự động)', ex: 'Boeing 777 has an override function for ultimate pilot control.' },
      { term: 'ECAM', en: 'Electronic Centralized Aircraft Monitor', vi: 'Màn hình theo dõi tập trung điện tử trên Airbus', ex: 'Follow the emergency instructions on the lower ECAM display.' },
      { term: 'PFD', en: 'Primary Flight Display', vi: 'Màn hình hiển thị bay chính (tốc độ, độ cao, tư thế)', ex: 'All primary flight displays went dark after the electrical failure.' },
      { term: 'TCAS', en: 'Traffic Collision Avoidance System', vi: 'Hệ thống cảnh báo và tránh va chạm trên không', ex: 'Large aircraft carry TCAS to reduce mid-air collision risks.' }
    ],
    phrases: [
      { phrase: 'In other words...', usage: 'Diễn đạt lại ý bằng cách đơn giản hơn khi đối phương chưa rõ', vi: 'Nói cách khác...' },
      { phrase: 'To put it another way...', usage: 'Giải thích lại quy trình kỹ thuật theo cách dễ hiểu', vi: 'Diễn đạt theo cách khác là...' },
      { phrase: 'We have a system failure — displays are down.', usage: 'Báo cáo mất hiển thị thiết bị buồng lái', vi: 'Chúng tôi bị hỏng hệ thống — các màn hình đều tắt.' },
      { phrase: 'Ask for a holding pattern.', usage: 'Xin vào khu vực bay chờ để xử lý sự cố kỹ thuật', vi: 'Xin bay chờ (holding).' }
    ],
    scenario: {
      title: 'Mất điện toàn bộ màn hình hiển thị trên Airbus A319 (Script 17)',
      callsign: 'M246',
      position: 'Area Control',
      lines: [
        { role: 'PILOT', text: 'Brest, M246. Request descent.' },
        { role: 'ATC', text: 'M246. Cleared, descend FL 150.' },
        { role: 'PILOT', text: 'MAYDAY, MAYDAY, MAYDAY. M246. We have a system failure — lights and primary flight displays are down.' },
        { role: 'PILOT', text: 'System is back online now. Contact ATC so they know our situation and request a holding pattern.' }
      ]
    },
    quiz: [
      { q: 'Ưu điểm lớn của Datalink so với thoại VHF truyền thống là gì?', opts: ['Thay thế hoàn toàn thoại trong khẩn nguy', 'Giảm lỗi nghe nhầm và giảm nghẽn tần số cho các lệnh thường lệ', 'Không cần phi công đọc tin nhắn', 'Tăng gấp đôi tốc độ tàu bay'], ans: 1, exp: 'Datalink gửi lệnh thường lệ dạng văn bản giúp giảm nhầm lẫn và nghẽn tần số, nhưng không thay thế được thoại khi khẩn nguy.' },
      { q: 'Chức năng "override function" nghĩa là gì?', opts: ['Tự động tắt động cơ', 'Cho phép phi công can thiệp vượt qua giới hạn đặt sẵn của máy tính', 'Khóa cửa buồng lái', 'Chuyển sang tần số dự phòng'], ans: 1, exp: 'Override cho phép phi công nắm quyền điều khiển tối hậu vượt giới hạn tự động.' },
      { q: 'Chữ viết tắt PFD là màn hình nào trong buồng lái?', opts: ['Primary Flight Display', 'Power Fuel Distribution', 'Pilot Flight Data', 'Pressure Fault Detector'], ans: 0, exp: 'PFD = Primary Flight Display.' }
    ]
  },
  {
    id: 4,
    code: 'UNIT 4',
    title: 'Animals',
    titleVi: 'Động vật trên khu bay & Va chạm chim',
    focus: 'An ninh khu bay, va chạm chim (bird strike), xả nhiên liệu & nêu ý định',
    vocab: [
      { term: 'bird strike', en: 'A collision between an airborne bird and an aircraft', vi: 'Va chạm giữa tàu bay và chim', ex: 'A multiple bird strike damaged engine number one after take-off.' },
      { term: 'perimeter fence', en: 'Wire fence surrounding an airport to keep animals and intruders out', vi: 'Hàng rào an ninh bao quanh sân bay', ex: 'Check the perimeter fence to prevent wildlife from digging under.' },
      { term: 'bird scarer', en: 'Vehicle or device used to frighten birds away from the airfield', vi: 'Thiết bị / xe xua đuổi chim tại sân bay', ex: 'Airport operations dispatched a bird scarer near runway 25.' },
      { term: 'grass margin', en: 'The strip of grass alongside a runway or taxiway', vi: 'Dải cỏ ven đường băng / đường lăn', ex: 'Coyotes were spotted on the grass margin near the threshold.' },
      { term: 'ingest', en: 'To suck birds or debris into a jet engine', vi: 'Hút phải (chim/vật thể lạ) vào động cơ', ex: 'Your number one engine has ingested birds.' },
      { term: 'dump fuel', en: 'To release fuel in flight to reduce aircraft weight for landing', vi: 'Xả nhiên liệu trên không để giảm trọng lượng hạ cánh', ex: 'We need to dump fuel to landing weight before returning.' },
      { term: 'orbit', en: 'To fly in a circular holding path near the airfield', vi: 'Bay vòng tròn quanh khu vực sân bay', ex: 'We are going to make a left orbit of the airfield.' },
      { term: 'bulkhead', en: 'An upright wall separating compartments inside an aircraft', vi: 'Vách ngăn trong khoang tàu bay', ex: 'A loose animal damaged the cargo hold bulkhead.' }
    ],
    phrases: [
      { phrase: 'Say intentions.', usage: 'KSV hỏi kế hoạch xử lý tiếp theo của phi công', vi: 'Báo cáo ý định của anh.' },
      { phrase: 'Are you declaring an emergency?', usage: 'KSV xác nhận tình trạng khẩn nguy khi thấy khói/lửa động cơ', vi: 'Anh có tuyên bố tình trạng khẩn nguy không?' },
      { phrase: 'Turn left at your discretion.', usage: 'Cho phép phi công tự quyết định hướng vòng trái an toàn', vi: 'Rẽ trái tùy theo điều kiện của anh.' },
      { phrase: 'We intend to shut down engine number one.', usage: 'Phi công báo ý định tắt động cơ bị hỏng', vi: 'Chúng tôi dự định tắt động cơ số 1.' }
    ],
    scenario: {
      title: 'Va chạm đàn chim ngay sau cất cánh, cháy động cơ số 1 (Script 23-24)',
      callsign: 'S27H',
      position: 'Tower',
      lines: [
        { role: 'ATC', text: 'S27H, Moi Tower. We see flames and smoke from your left engine. Is everything OK?' },
        { role: 'PILOT', text: 'No, a bird has gone into the engine at 1,800. We’ve lost number one engine. S27H.' },
        { role: 'ATC', text: 'S27H. Are you declaring an emergency? State persons and fuel on board.' },
        { role: 'PILOT', text: 'Declaring an emergency. Three crew members, 194,000 kg fuel. Planning on coming back.' },
        { role: 'ATC', text: 'S27H. Can you make right turns?' },
        { role: 'PILOT', text: 'Negative, sir. Right turns will be very hard. We plan to dump fuel to landing weight.' },
        { role: 'ATC', text: 'S27H. Understand you are unable to make right turns. Turn left at your discretion.' }
      ]
    },
    quiz: [
      { q: 'Khi tàu bay vừa cất cánh bị va chạm chim nặng và quá tải trọng hạ cánh, phi công thường xin làm gì trước khi hạ cánh?', opts: ['Tăng tốc độ tối đa', 'Xả nhiên liệu (dump fuel) về trọng lượng hạ cánh cho phép', 'Tắt toàn bộ thiết bị điện', 'Mở cửa thoát hiểm'], ans: 1, exp: 'Phi công cần xả bớt nhiên liệu (dump fuel to landing weight) trước khi quay lại hạ cánh.' },
      { q: 'Động từ "ingest" trong sự cố bird strike có nghĩa là gì?', opts: ['Động cơ hút phải chim vào bên trong', 'Chim bay ngang qua kính chắn gió', 'Chim đậu trên đường lăn', 'Thả lưới bắt chim'], ans: 0, exp: 'Engine ingested birds = động cơ hút phải chim.' },
      { q: 'Cấu trúc nào diễn đạt đúng ý "Đường băng cần được kiểm tra"?', opts: ['The runway needs checking', 'The runway needs check', 'The runway need to checking', 'The runway is need check'], ans: 0, exp: 'Unit 4 dạy: need + V-ing mang nghĩa bị động (needs checking = needs to be checked).' }
    ]
  },
  {
    id: 5,
    code: 'UNIT 5',
    title: 'Gravity',
    titleVi: 'Điều khiển bay & Sự cố mất thủy lực',
    focus: 'Trục điều khiển (pitch/roll/yaw), đơn vị đo, mất áp suất thủy lực & radar vector',
    vocab: [
      { term: 'pitch', en: 'Upward or downward movement of the aircraft nose', vi: 'Chúc ngóc mũi tàu bay', ex: 'We are still trying to fight the pitch and bank.' },
      { term: 'roll / bank', en: 'Tilting of the aircraft wings to the left or right', vi: 'Nghiêng cánh tàu bay sang trái/phải', ex: 'Control the roll by moving the yoke left or right.' },
      { term: 'yaw', en: 'Left or right movement of the aircraft nose around the vertical axis', vi: 'Xoay mũi tàu bay sang trái/phải (lệch hướng)', ex: 'Rudder pedals control the yaw of the aircraft.' },
      { term: 'asymmetrical thrust', en: 'Using unequal power on left and right engines to turn the aircraft', vi: 'Sử dụng lực đẩy không đối xứng của hai động cơ để lái hướng', ex: 'With hydraulic loss, they use asymmetrical thrust to make big turns.' },
      { term: 'spoilers', en: 'Panels on top of wings used to reduce lift and slow the aircraft', vi: 'Cánh giảm lực nâng / phanh khí động', ex: 'We don’t think we have spoilers or reverse thrust.' },
      { term: 'reverse thrust', en: 'Redirecting engine thrust forward to help slow the plane on landing', vi: 'Đảo chiều lực đẩy động cơ khi xả đà hạ cánh', ex: 'Without hydraulics, reverse thrust may be unavailable.' },
      { term: 'straight-in approach', en: 'An approach aligned directly with the runway without a traffic circuit', vi: 'Tiếp cận thẳng vào đường băng', ex: 'We would like to make a very long straight-in approach.' },
      { term: 'overrun', en: 'To fail to stop before the end of the runway during landing', vi: 'Chạy trượt quá cuối đường băng', ex: 'Executive 56 landed safely but overran the runway.' }
    ],
    phrases: [
      { phrase: 'We’re having trouble controlling the attitude.', usage: 'Phi công báo mất ổn định tư thế bay', vi: 'Chúng tôi đang gặp khó khăn khi điều khiển tư thế tàu bay.' },
      { phrase: 'Just tell me what you need and I’ll get it for you.', usage: 'KSV trấn an và hỗ trợ tối đa cho tổ bay khẩn nguy', vi: 'Hãy nói cho tôi biết anh cần gì, tôi sẽ thu xếp cho anh.' },
      { phrase: 'Would you like emergency assistance at the far end of the runway?', usage: 'KSV đề nghị bố trí xe cứu hỏa/cứu nạn ở cuối đường băng', vi: 'Anh có cần lực lượng cứu hộ chờ ở cuối đường băng không?' },
      { phrase: 'Do you want me to line you up with the end of the runway?', usage: 'KSV đề nghị dẫn đường radar (vector) thẳng tim đường băng', vi: 'Anh có muốn tôi dẫn hướng thẳng tim đường băng không?' }
    ],
    scenario: {
      title: 'Mất áp suất thủy lực, lái bằng lực đẩy động cơ (Script 29-31)',
      callsign: 'Executive 56',
      position: 'Approach Control',
      lines: [
        { role: 'PILOT', text: 'Approach. Executive 56. We are having trouble controlling attitude. Declaring an emergency.' },
        { role: 'ATC', text: 'Executive 56, roger your emergency. State intentions.' },
        { role: 'PILOT', text: 'We’ve got low hydraulic pressure and very little deflection. We are using asymmetrical thrust and can only make big turns.' },
        { role: 'ATC', text: 'Executive 56. Roger. Big turns only. Manoeuvre at your discretion.' },
        { role: 'PILOT', text: 'Please keep giving us vectors to the field. We’ll need the longest runway possible.' },
        { role: 'ATC', text: 'Executive 56. Roger. Turn left heading 050. Cleared to land runway 07, wind 170 with 26 kt.' }
      ]
    },
    quiz: [
      { q: 'Khi mất hoàn toàn hệ thống thủy lực điều khiển bánh lái, phi công có thể dùng cách nào để đổi hướng?', opts: ['Thả càng đáp liên tục', 'Dùng lực đẩy không đối xứng giữa các động cơ (asymmetrical thrust)', 'Mở cửa sổ buồng lái', 'Tắt hết đèn hạ cánh'], ans: 1, exp: 'Trong Unit 5, tổ bay Executive 56 dùng asymmetrical thrust (tăng/giảm ga hai bên động cơ) để rẽ vòng lớn.' },
      { q: 'Đơn vị "kt" dùng để đo đại lượng nào?', opts: ['Tầm nhìn', 'Áp suất khí quyển', 'Tốc độ (knots - hải lý/giờ)', 'Độ cao'], ans: 2, exp: 'kt = knots (1 hải lý/giờ).' },
      { q: 'Cụm từ nào diễn tả sự cố tàu bay hạ cánh nhưng không dừng kịp trước cuối đường băng?', opts: ['Go around', 'Overrun the runway', 'Touch and go', 'Push back'], ans: 1, exp: 'Overrun the runway = chạy vượt quá cuối đường băng.' }
    ]
  },
  {
    id: 6,
    code: 'UNIT 6',
    title: 'Health',
    titleVi: 'Cấp cứu y tế & Áp lực công việc',
    focus: 'Tình huống y tế trên tàu bay (MedLink), chuyển hướng hạ cánh & quản lý stress của KSV',
    vocab: [
      { term: 'cardiac arrest', en: 'Sudden stopping of the heart', vi: 'Ngừng tim đột ngột', ex: 'In case of cardiac arrest, cabin crew are trained to give CPR.' },
      { term: 'defibrillator', en: 'A machine that restores normal heart rhythm with an electric shock', vi: 'Máy sốc tim khử rung', ex: 'Many airlines carry defibrillators on board.' },
      { term: 'anaphylactic shock', en: 'A sudden, life-threatening allergic reaction', vi: 'Sốc phản vệ do dị ứng nặng', ex: 'EpiPens are carried to treat anaphylactic shock.' },
      { term: 'decompression sickness', en: 'Dangerous condition caused by climbing too high too soon after diving', vi: 'Bệnh giảm áp (thường gặp khi lặn biển xong lên máy bay sớm)', ex: 'Stop climbing and divert to an airfield with a decompression chamber.' },
      { term: 'diversion', en: 'Redirecting a flight to an alternate airport instead of its destination', vi: 'Chuyển hướng hạ cánh xuống sân bay dự bị', ex: 'Heart attacks are the leading medical cause of flight diversions.' },
      { term: 'consciousness', en: 'The state of being awake and aware of surroundings', vi: 'Ý thức / sự tỉnh táo', ex: 'The passenger lost consciousness and hasn’t regained it yet.' },
      { term: 'run down', en: 'Unhealthy and tired from too little sleep and too much work', vi: 'Suy nhược, kiệt sức', ex: 'Long night shifts without breaks can leave controllers run down.' },
      { term: 'unfocused', en: 'Unable to concentrate properly on tasks', vi: 'Mất tập trung', ex: 'Exhausted staff become unfocused and prone to operational mistakes.' }
    ],
    phrases: [
      { phrase: 'We have a medical situation on board.', usage: 'Phi công báo có hành khách cấp cứu trên chuyến bay', vi: 'Chúng tôi có tình huống khẩn cấp y tế trên tàu bay.' },
      { phrase: 'Request an alternate close to a decompression chamber.', usage: 'Nhờ KSV tìm sân bay dự bị có buồng điều trị giảm áp', vi: 'Yêu cầu sân bay dự bị gần buồng giảm áp.' },
      { phrase: 'Levelling off and initiating descent.', usage: 'Phi công ngừng lấy độ cao và xin hạ độ cao khẩn vì y tế', vi: 'Giữ bằng độ cao và bắt đầu hạ độ cao.' },
      { phrase: 'Keep us advised.', usage: 'KSV yêu cầu tổ bay tiếp tục cập nhật diễn biến', vi: 'Tiếp tục thông báo cập nhật cho chúng tôi.' }
    ],
    scenario: {
      title: 'Hành khách bị bệnh giảm áp sau khi lặn biển, xin dừng lấy độ cao (Script 36)',
      callsign: 'Divestream 290',
      position: 'Area Control & MedLink',
      lines: [
        { role: 'PILOT', text: 'Cairo Centre, this is Divestream 290. We have a medical situation on board and are contacting MedLink.' },
        { role: 'ATC', text: 'Divestream 290, Cairo Centre. Roger, you have a medical problem on board. Keep us advised.' },
        { role: 'PILOT', text: 'MedLink advises this is decompression sickness. We must stop climbing, descend right away and divert.' },
        { role: 'PILOT', text: 'Roger, levelling off and initiating descent. Request ATC help find an alternate near the Red Sea.' }
      ]
    },
    quiz: [
      { q: 'Trong trường hợp hành khách bị bệnh giảm áp (decompression sickness) khi tàu bay đang lấy độ cao, bác sĩ MedLink khuyên gì?', opts: ['Tiếp tục bay lên mực bay cao nhất', 'Ngừng lấy độ cao, hạ độ cao ngay và chuyển hướng đến sân bay có buồng giảm áp', 'Giảm áp suất khoang hành khách', 'Chờ tới sân bay đích'], ans: 1, exp: 'Mỗi feet tăng độ cao làm bệnh giảm áp nặng hơn, cần dừng leo cao, hạ độ cao và chuyển hướng ngay.' },
      { q: 'Từ "diversion" có nghĩa là gì?', opts: ['Sự giải trí trên chuyến bay', 'Việc chuyển hướng chuyến bay tới sân bay khác', 'Cất cánh sớm hơn giờ dự kiến', 'Kiểm tra hành lý'], ans: 1, exp: 'Diversion = chuyển hướng chuyến bay.' },
      { q: 'Tính từ nào mô tả trạng thái KSV "bị mất tập trung" do mệt mỏi?', opts: ['Irritable', 'Unfocused', 'Alert', 'Steady'], ans: 1, exp: 'Unfocused = không tập trung.' }
    ]
  },
  {
    id: 7,
    code: 'UNIT 7',
    title: 'Fire',
    titleVi: 'Hàng nguy hiểm & Cháy trên tàu bay',
    focus: 'Hàng nguy hiểm (Dangerous Goods), cháy khoang/hệ thống điện & hạ độ cao khẩn cấp',
    vocab: [
      { term: 'dangerous goods', en: 'Items or substances capable of posing a risk to health, safety or property', vi: 'Hàng hóa nguy hiểm (cấm hoặc phải khai báo khi bay)', ex: 'Undeclared dangerous goods caused smoke in the cargo hold.' },
      { term: 'short circuit', en: 'Faulty electrical connection causing excessive current and sparks', vi: 'Chập mạch điện', ex: 'A brake cable caused a short circuit of the battery terminals.' },
      { term: 'circuit-breaker tripped', en: 'Safety switch automatically cut off power due to overload', vi: 'Cầu dao / CB tự ngắt do quá tải hoặc chập điện', ex: 'Three circuit-breakers have tripped in the cockpit.' },
      { term: 'overheated', en: 'Became dangerously hot', vi: 'Bị quá nhiệt', ex: 'Maybe the washroom fan has overheated.' },
      { term: 'smoulder', en: 'To burn slowly with smoke but without visible flames', vi: 'Cháy âm ỉ sinh khói (chưa bùng ngọn lửa)', ex: 'There was something smouldering in the rear washroom.' },
      { term: 'extinguish', en: 'To put out a fire completely', vi: 'Dập tắt đám cháy', ex: 'The cabin crew sprayed the area with a fire extinguisher.' },
      { term: 'flammable liquid', en: 'A liquid that catches fire easily', vi: 'Chất lỏng dễ cháy', ex: 'Flammable liquids must not leak in stowed baggage.' },
      { term: 'goggles', en: 'Protective eyewear worn against thick smoke', vi: 'Kính bảo hộ chống khói', ex: 'Put on your oxygen mask and goggles before investigating the smoke.' }
    ],
    phrases: [
      { phrase: 'Three circuit-breakers have tripped.', usage: 'Báo lỗi hệ thống điện trên tàu bay', vi: 'Ba cầu dao (CB) đã bị nhảy ngắt.' },
      { phrase: 'The smoke’s too heavy; passengers have trouble breathing.', usage: 'Báo cáo mức độ khói nghiêm trọng trong khoang', vi: 'Khói quá dày đặc; hành khách bắt đầu khó thở.' },
      { phrase: 'Initiating an emergency descent.', usage: 'Tuyên bố bắt đầu hạ độ cao khẩn cấp', vi: 'Bắt đầu hạ độ cao khẩn cấp.' },
      { phrase: 'You are prohibited from / mustn’t carry undeclared explosives.', usage: 'Diễn đạt quy định cấm trong an toàn bay', vi: 'Nghiêm cấm mang chất nổ không khai báo.' }
    ],
    scenario: {
      title: 'Cháy điện tạo khói dày ở khoang sau trên B747 (Script 04-06)',
      callsign: 'Siberian 3A / B747',
      position: 'Area Control',
      lines: [
        { role: 'ATC', text: 'Siberian 3A, Kunming Centre, maintain FL 380 Mach .85.' },
        { role: 'PILOT', text: 'Maintain FL 380 Mach .85. Siberian 3A.' },
        { role: 'PILOT', text: 'Three circuit-breakers have tripped. Cabin crew reports an electrical burning smell in the rear washrooms.' },
        { role: 'PILOT', text: 'The smoke is too heavy and passengers are having trouble breathing. We have to go down — initiating an emergency descent!' }
      ]
    },
    quiz: [
      { q: 'Động từ "smoulder" mô tả hiện tượng cháy như thế nào?', opts: ['Nổ tung tức thì', 'Cháy âm ỉ sinh khói nhưng chưa có ngọn lửa lớn', 'Đã dập tắt hoàn toàn', 'Bị đóng băng'], ans: 1, exp: 'Smoulder = burn slowly, producing smoke but no flames.' },
      { q: '"A circuit-breaker tripped" có nghĩa là gì?', opts: ['Cầu dao bảo vệ điện đã tự ngắt', 'Động cơ tăng tốc đột ngột', 'Cửa khoang hàng bị kẹt', 'Đèn đường băng tắt'], ans: 0, exp: 'Circuit-breaker trips khi có quá tải hoặc chập mạch.' },
      { q: 'Từ nào đồng nghĩa với "put out a fire"?', opts: ['Ignite', 'Extinguish', 'Spread', 'Set off'], ans: 1, exp: 'Extinguish = dập tắt lửa.' }
    ]
  },
  {
    id: 8,
    code: 'UNIT 8',
    title: 'Meteorology',
    titleVi: 'Khí tượng hàng không & Gió đứt',
    focus: 'Microburst, Wind shear, PIREP, cảnh báo thời tiết & yêu cầu nhắc lại thông tin',
    vocab: [
      { term: 'microburst', en: 'Intense localized downdraught of cold air hitting the ground and spreading out', vi: 'Luồng khí giáng cực mạnh cục bộ (Microburst)', ex: 'The tower controller issued a microburst alert on short final.' },
      { term: 'wind shear', en: 'Sudden change in wind speed and/or direction over a short distance', vi: 'Gió đứt / hiện tượng thay đổi gió đột ngột', ex: 'Be on the alert for wind shear one mile final.' },
      { term: 'downdraught', en: 'A strong downward current of air inside a thunderstorm', vi: 'Luồng khí giáng xuống', ex: 'A microburst consists of a fierce downdraught of cold air.' },
      { term: 'PIREP', en: 'Pilot Report of actual weather conditions encountered in flight', vi: 'Báo cáo thời tiết thực tế từ phi công (PIREP)', ex: 'I’d appreciate a PIREP from the company traffic in front of us.' },
      { term: 'overcast', en: 'Sky completely covered with clouds', vi: 'Bầu trời âm u / mây che phủ hoàn toàn (OVC)', ex: 'Winters can be overcast with drizzle.' },
      { term: 'slippery', en: 'Surface with low friction due to standing water, ice or slush', vi: 'Trơn trượt (ảnh hưởng cự ly dừng hạ cánh)', ex: 'Expect longer stopping distances because the runway is slippery.' },
      { term: 'black ice', en: 'Thin, transparent layer of ice on a runway surface', vi: 'Băng đen (lớp băng mỏng trong suốt rất trơn trên đường băng)', ex: 'Check braking action for black ice in freezing conditions.' },
      { term: 'slush', en: 'Partly melted snow on the ground', vi: 'Tuyết tan ướt trên mặt đường băng', ex: 'Slush on the runway reduces braking efficiency.' }
    ],
    phrases: [
      { phrase: 'Be on the alert for wind shear.', usage: 'Cảnh báo phi công đề phòng gió đứt', vi: 'Cảnh giác hiện tượng gió đứt.' },
      { phrase: 'Watch out for microburst activity.', usage: 'Cảnh báo hoạt động microburst trên đường tiếp cận', vi: 'Đề phòng hoạt động microburst.' },
      { phrase: 'Microburst alert: 35 kt loss one mile final.', usage: 'Thông báo mất tốc độ gió dự kiến trên trục tiếp cận', vi: 'Cảnh báo microburst: mất 35 knot ở cự ly 1 dặm cuối.' },
      { phrase: 'I didn’t catch the word before "control positions".', usage: 'Hỏi lại chính xác phần bị nghe sót', vi: 'Tôi chưa nghe rõ từ đứng trước cụm "control positions".' }
    ],
    scenario: {
      title: 'Cảnh báo Microburst và Gió đứt ở tiếp cận ngắn (Script 13-14)',
      callsign: 'Quickair 638',
      position: 'Tower',
      lines: [
        { role: 'ATC', text: 'Quickair 638. Cleared to land runway 27R. Surface wind 270 at 19 kt. Visibility 700 ft and decreasing.' },
        { role: 'ATC', text: 'Attention all aircraft. Runway 27 arrival. Microburst alert. 35 kt loss one mile final. Watch out for microburst activity.' },
        { role: 'PILOT', text: 'Roger, wind speed now 24 kt. Looking out for microburst activity. Quickair 638.' },
        { role: 'PILOT', text: 'We are -20 kt! This wind shear is going to prevent us from landing. Let’s take it around to the right. Maximum power, nose up, positive climb!' }
      ]
    },
    quiz: [
      { q: 'Hiện tượng Microburst ảnh hưởng lên tàu bay đang hạ cánh theo thứ tự nào?', opts: ['Gió xuôi → Gió ngược → Tăng lực nâng', 'Gió ngược (tăng lực nâng) → Luồng giáng xuống → Gió xuôi mạnh (mất tốc độ & lực nâng đột ngột)', 'Chỉ có mưa đá nhẹ', 'Không ảnh hưởng tới tốc độ bay'], ans: 1, exp: 'Theo sơ đồ Unit 8: Headwind increases → Increased lift → Downdraught → Tailwind increases → Suddenly loses lift and air speed.' },
      { q: 'PIREP là viết tắt của gì?', opts: ['Pilot Report', 'Primary Instrument Repair', 'Pressure Index Report', 'Position Information Reply'], ans: 0, exp: 'PIREP = Pilot Report (báo cáo điều kiện thời tiết thực tế từ phi công).' },
      { q: 'Nếu bạn không nghe rõ một từ trong bản tin của KSV, câu nào lịch sự và chính xác nhất?', opts: ['Speak louder!', 'I didn’t catch the word before...', 'Your radio is broken', 'Skip that'], ans: 1, exp: 'Unit 8 luyện cấu trúc: "I didn’t catch..." / "What did you say after...?"' }
    ]
  },
  {
    id: 9,
    code: 'UNIT 9',
    title: 'Landings',
    titleVi: 'Hạ cánh khó, Sự cố càng đáp & Giải quyết hiểu nhầm',
    focus: 'Thao tác cất/hạ cánh, sự cố càng đáp (undercarriage), bay thấp kiểm tra & sửa lỗi hiểu nhầm',
    vocab: [
      { term: 'undercarriage', en: 'The landing gear assembly (wheels and struts) of an aircraft', vi: 'Bộ càng đáp của tàu bay', ex: 'We are having problems extending the nose undercarriage.' },
      { term: 'rotate', en: 'To raise the nose of an aircraft during take-off', vi: 'Kéo ngóc mũi rời đường băng khi cất cánh', ex: 'Rotating too slowly caused a tail strike on the runway.' },
      { term: 'flare', en: 'To pitch the nose up just before touchdown to absorb landing impact', vi: 'Thao tác kéo bằng (flare) ngay trước khi chạm bánh', ex: 'You flared smoothly and touched down on the main gear.' },
      { term: 'roll out', en: 'The deceleration run along the runway after touching down', vi: 'Chạy xả đà trên đường băng sau khi chạm bánh', ex: 'You only have a short 7,054 ft for roll-out.' },
      { term: 'low pass', en: 'Flying low over the runway without landing for visual inspection', vi: 'Bay thông trường thấp để KSV quan sát bằng mắt', ex: 'Request low pass for visual inspection of the nose gear.' },
      { term: 'belly-landing', en: 'Landing an aircraft on its fuselage without extended landing gear', vi: 'Hạ cánh bằng bụng (khi càng đáp không thả được)', ex: 'Use runway 34L for the belly-landing; crash services activated.' },
      { term: 'seize', en: 'To suddenly jam or stop moving properly (e.g. brakes)', vi: 'Bị bó kẹt cứng (thường gặp ở phanh bị quá nhiệt)', ex: 'The aircraft’s brakes overheated and seized on the runway.' },
      { term: 'displaced threshold', en: 'A runway threshold located at a point other than the physical beginning', vi: 'Ngưỡng đường băng dịch chuyển', ex: 'Runway 01 has a displaced threshold leaving 5,436 ft useable.' }
    ],
    phrases: [
      { phrase: 'Cleared low pass runway 09, not below 500 ft, QFE 1006.', usage: 'Cấp phép bay thông trường thấp kiểm tra càng đáp', vi: 'Cho phép bay thấp qua đường băng 09, không dưới 500 ft, QFE 1006.' },
      { phrase: 'Negative. You haven’t understood. Your main gear is not retracted.', usage: 'KSV đính chính ngay khi thấy phi công hiểu sai tình trạng càng', vi: 'Không phải. Anh chưa hiểu đúng. Càng chính của anh chưa thu vào.' },
      { phrase: 'The nose wheel appears down, but it’s at a 90° angle.', usage: 'KSV mô tả kết quả quan sát càng mũi khi bay thông trường', vi: 'Bánh mũi có vẻ đã thả nhưng đang bị xoay lệch góc 90 độ.' },
      { phrase: 'Please read back in full.', usage: 'Yêu cầu đọc lại toàn bộ huấn lệnh để tránh sai sót', vi: 'Đề nghị đọc lại đầy đủ.' }
    ],
    scenario: {
      title: 'Không có đèn xanh càng mũi – Bay thấp kiểm tra (Script 20-21)',
      callsign: 'Macair 319',
      position: 'Tower',
      lines: [
        { role: 'PILOT', text: 'PAN PAN, PAN PAN, PAN PAN. Macair 319. I can’t see a green light for my nose gear. Request low pass for visual inspection.' },
        { role: 'ATC', text: 'Macair 319. Cleared low pass runway 09. Surface wind 010 at 10 kt. Not below 500 ft. QFE 1006. Report final.' },
        { role: 'PILOT', text: 'I’m sorry. The nose wheel is in position? Is that correct? Macair 319.' },
        { role: 'ATC', text: 'Macair 319. Negative, that’s incorrect. The nose wheel appears down but it’s at a 90° angle.' },
        { role: 'PILOT', text: 'I understand the nose gear is down but stuck at 90°. Macair 319.' },
        { role: 'ATC', text: 'Macair 319. Affirm. That’s right. Climb to altitude 2,000 ft and circle the aerodrome.' }
      ]
    },
    quiz: [
      { q: 'Khi càng đáp không có tín hiệu khóa (no green light), phi công thường xin KSV thực hiện thao tác nào?', opts: ['Push back', 'Low pass for visual inspection', 'Full roll', 'Aborted take-off'], ans: 1, exp: 'Bay thông trường thấp (low pass) để KSV trên đài chỉ huy dùng ống nhòm quan sát trạng thái càng.' },
      { q: '"Belly-landing" nghĩa là gì?', opts: ['Hạ cánh vượt đường băng', 'Hạ cánh bằng bụng tàu bay do càng không thả được', 'Hạ cánh trong sương mù', 'Hạ cánh ngược chiều gió'], ans: 1, exp: 'Belly-landing = hạ cánh bằng bụng.' },
      { q: 'Khi nghe phi công hiểu ngược thông báo (tưởng càng đã thu trong khi càng vẫn thò ra), KSV cần nói gì trước tiên?', opts: ['Roger, thank you', 'Negative. You haven’t understood...', 'Cleared to climb', 'Stand by indefinitely'], ans: 1, exp: 'Phải phủ nhận ngay bằng "Negative" và đính chính rõ ràng.' }
    ]
  },
  {
    id: 10,
    code: 'UNIT 10',
    title: 'Fuel',
    titleVi: 'Nhiên liệu & Sự cố đóng băng nhiên liệu',
    focus: 'Thuật ngữ nhiên liệu, Gimli Glider, đóng băng nhiên liệu & diễn đạt kỳ vọng chuẩn',
    vocab: [
      { term: 'fuel starvation', en: 'Failure of fuel to reach the engines even when fuel may remain in tanks', vi: 'Động cơ bị đói / tắt do không được cấp nhiên liệu', ex: 'Both engines flamed out due to fuel starvation.' },
      { term: 'fuel shortage', en: 'A lack of sufficient fuel on board', vi: 'Thiếu hụt nhiên liệu', ex: 'The crew had no indication of a fuel shortage until the second alarm.' },
      { term: 'fuel gauge', en: 'Cockpit instrument measuring the amount of fuel in tanks', vi: 'Đồng hồ đo lượng nhiên liệu', ex: 'The cockpit fuel gauges were inoperative before departure.' },
      { term: 'fuel flow', en: 'The continuous rate of movement of fuel to the engine', vi: 'Lưu lượng dòng nhiên liệu vào động cơ', ex: 'Fuel flow is much lower than it should be.' },
      { term: 'torque pressure', en: 'Twisting force output reading on turboprop engines', vi: 'Áp suất mô-men xoắn động cơ', ex: 'Torque pressure is meant to be at 100, not 40.' },
      { term: 'feather the engine', en: 'To turn propeller blades edge-on to the wind to minimize drag when engine fails', vi: 'Xoay lá cánh quạt xuôi dòng gió để giảm lực cản khi tắt động cơ', ex: 'Number one engine is gone. Feather the engine.' },
      { term: 'power-off landing', en: 'Landing without engine thrust (gliding to land)', vi: 'Hạ cánh không động cơ (lượn hạ cánh)', ex: 'The crew executed a power-off landing after double engine loss.' },
      { term: 'miscalculate / underestimate', en: 'To calculate wrongly / estimate too low', vi: 'Tính toán sai / ước lượng thấp hơn thực tế', ex: 'Confusing pounds and kilograms underestimated the fuel load by half.' }
    ],
    phrases: [
      { phrase: 'Fuel flow should be much higher.', usage: 'Diễn đạt thông số đáng lẽ phải đạt được', vi: 'Lưu lượng nhiên liệu đáng lẽ phải cao hơn nhiều.' },
      { phrase: 'You’re not supposed to move from the taxiway without direct instructions.', usage: 'Nhắc quy định bắt buộc không được tự ý di chuyển', vi: 'Anh không được phép rời đường lăn khi chưa có lệnh trực tiếp.' },
      { phrase: 'Torque pressure is meant to be at 100, not 40.', usage: 'So sánh giá trị chuẩn thiết kế với giá trị thực tế lỗi', vi: 'Áp suất mô-men xoắn chuẩn phải là 100, không phải 40.' },
      { phrase: 'Activate fire, crash, rescue services.', usage: 'KSV kích hoạt lực lượng khẩn nguy sân bay', vi: 'Kích hoạt lực lượng cứu hỏa, cứu nạn.' }
    ],
    scenario: {
      title: 'Đóng băng nhiên liệu, mất cả 2 động cơ khi tiếp cận (Script 27)',
      callsign: 'Polar 69',
      position: 'Bodo Tower',
      lines: [
        { role: 'ATC', text: 'Polar 69. Roger. Report turning final, runway 29. Wind 320 at 10 kt.' },
        { role: 'PILOT', text: 'PAN PAN, PAN PAN, PAN PAN. Bodo Tower, Polar 69. We’ve lost one engine and are turning final.' },
        { role: 'PILOT', text: 'Tower, Polar 69 request fire, crash, rescue services. We are losing the other engine!' },
        { role: 'ATC', text: 'Polar 69. Roger. I’ll activate fire, crash, rescue. Say your fuel and persons on board.' },
        { role: 'PILOT', text: 'Two crew and 120 passengers. We’ve lost both engines — we’ll have to land on the river!' }
      ]
    },
    quiz: [
      { q: 'Nguyên nhân gốc dẫn đến sự cố "Gimli Glider" (Boeing 767 hết sạch nhiên liệu giữa trời) là gì?', opts: ['Thủng thùng dầu ở độ cao 41,000 ft', 'Nhầm lẫn đơn vị tính giữa pound và kilogram khi đồng hồ đo nhiên liệu hỏng', 'Bị chim va chạm cả hai động cơ', 'Đóng băng đường ống ở mặt đất'], ans: 1, exp: 'Tính toán thủ công bằng pounds nhưng nhập vào máy tính dùng đơn vị kilograms khiến lượng dầu thực tế chỉ bằng một nửa.' },
      { q: 'Hành động "feather the engine" (xuôi lá cánh quạt) nhằm mục đích gì khi hỏng động cơ cánh quạt?', opts: ['Tăng lực đẩy tiến tới', 'Giảm tối đa lực cản khí động của cánh quạt chết', 'Xả nhiên liệu nhanh hơn', 'Làm mát buồng lái'], ans: 1, exp: 'Feathering turns blades edge-on into the airflow to reduce drag.' },
      { q: 'Câu nào diễn đạt đúng "Đèn cảnh báo đáng lẽ không được phép nhấp nháy"?', opts: ['The warning light is not meant to be flashing', 'The warning light is meant to flash', 'The warning light shouldn’t to flash', 'The warning light supposed not flashing'], ans: 0, exp: 'Unit 10 dùng: should / be supposed to / be meant to.' }
    ]
  },
  {
    id: 11,
    code: 'UNIT 11',
    title: 'Pressure',
    titleVi: 'Giảm áp khoang & Hạ độ cao khẩn cấp',
    focus: 'Giảm áp đột ngột (decompression), hư hỏng cấu trúc, hậu quả & nhấn trọng âm đính chính',
    vocab: [
      { term: 'explosive decompression', en: 'Sudden, violent loss of cabin pressure in less than a second', vi: 'Giảm áp nổ / mất áp suất khoang đột ngột dữ dội', ex: 'Explosive decompression at 17,000 ft blew out the front windscreen.' },
      { term: 'depressurization', en: 'Loss of air pressure inside the pressurized aircraft cabin', vi: 'Sự mất áp suất trong khoang tàu bay', ex: 'Understand you are depressurized; cleared to FL 100.' },
      { term: 'metal fatigue', en: 'Weakening of metal structure caused by repeated stress cycles', vi: 'Hiện tượng mỏi kim loại trên thân vỏ tàu bay', ex: 'Corrosion and metal fatigue led to fuselage failure.' },
      { term: 'buckled', en: 'Bent or deformed under pressure or impact', vi: 'Bị cong vênh / biến dạng khung', ex: 'The nose gear buckled on landing and caused further damage.' },
      { term: 'dented', en: 'Having a hollow mark in the surface from an impact (e.g. hail or birds)', vi: 'Bị móp lõm (do mưa đá hoặc va chạm chim)', ex: 'The leading edges and engine cowls are badly dented by hail.' },
      { term: 'punctured', en: 'Having a small hole made by a sharp object or impact', vi: 'Bị thủng lỗ', ex: 'A flock of birds punctured the aircraft skin eleven times.' },
      { term: 'shattered / smashed', en: 'Broken into many small pieces (e.g. cockpit windshield)', vi: 'Bị vỡ nát / vỡ vụn (kính buồng lái)', ex: 'The left side of the windshield has smashed in the hailstorm.' },
      { term: 'breaking up', en: 'Radio transmission signal is cutting in and out, hard to hear', vi: 'Tín hiệu liên lạc bị chập chờn, ngắt quãng', ex: 'Kite 63, you are breaking up. Say again.' }
    ],
    phrases: [
      { phrase: 'You are breaking up. Say again.', usage: 'Thông báo tín hiệu thoại bị đứt quãng và yêu cầu nhắc lại', vi: 'Tín hiệu của anh bị ngắt quãng. Đề nghị nhắc lại.' },
      { phrase: 'Understand you are depressurized. Descend to FL 100. Report reaching.', usage: 'KSV cấp mực bay an toàn có đủ oxy để thở', vi: 'Rõ anh bị mất áp suất. Hạ xuống FL 100. Báo cáo khi đạt.' },
      { phrase: 'Not fifty minutes — fifteen minutes!', usage: 'Nhấn mạnh âm tiết đối lập để sửa hiểu nhầm số (50 vs 15)', vi: 'Không phải năm mươi phút — là mười lăm phút!' },
      { phrase: 'Otherwise he might not survive.', usage: 'Diễn đạt hậu quả khẩn cấp cần ưu tiên y tế', vi: 'Nếu không anh ấy có thể không qua khỏi.' }
    ],
    scenario: {
      title: 'Giảm áp đột ngột & Kính buồng lái vỡ do mưa đá (Script 32)',
      callsign: 'Kite 63',
      position: 'Area Control',
      lines: [
        { role: 'PILOT', text: 'MAYDAY, MAYDAY, MAYDAY. Centre. Kite 63. Making an emergency descent.' },
        { role: 'ATC', text: 'Calling station. Say again. You are breaking up.' },
        { role: 'PILOT', text: 'Kite 63. We had a rapid decompression just west of PAYAM VOR, passing FL 240.' },
        { role: 'ATC', text: 'Kite 63. Understand you are depressurized. Cleared to FL 100. Squawk 7700.' },
        { role: 'PILOT', text: 'FL 100, Squawk 7700. Captain is unconscious. Request immediate landing and medical services.' },
        { role: 'ATC', text: 'Kite 63. Roger, straight-in approach and landing runway 07. Wind 160 at 11 kt.' }
      ]
    },
    quiz: [
      { q: 'Khi KSV nói "You’re breaking up" qua vô tuyến, ý nghĩa là gì?', opts: ['Tàu bay đang gãy làm đôi', 'Tín hiệu liên lạc vô tuyến bị chập chờn, ngắt quãng', 'Chuyến bay bị hủy', 'Đám mây đang tan'], ans: 1, exp: 'Breaking up trong R/T = tín hiệu giọng nói bị đứt quãng/nhiễu khó nghe.' },
      { q: 'Tại sao khi giảm áp khoang, KSV thường cho tàu bay hạ khẩn cấp xuống khoảng FL 100 (10,000 ft)?', opts: ['Để tiết kiệm nhiên liệu', 'Vì ở độ cao 10,000 ft trở xuống có đủ oxy tự nhiên để hít thở', 'Để radar dễ nhìn thấy hơn', 'Vì quy định tiếng ồn'], ans: 1, exp: 'Unit 11 giải thích ở độ cao khoảng 10,000–11,000 ft có đủ oxy để thở không cần mặt nạ.' },
      { q: 'Từ nào mô tả kính buồng lái bị "móp" vs "vỡ nát"?', opts: ['Dented = móp (kim loại); Smashed/Shattered = vỡ nát (kính)', 'Dented = vỡ nát; Smashed = rỉ sét', 'Buckled = rách; Corroded = móp', 'Cả hai đều là rò rỉ dầu'], ans: 0, exp: 'Dented = bị móp; Smashed/Shattered = vỡ nát.' }
    ]
  },
  {
    id: 12,
    code: 'UNIT 12',
    title: 'Security',
    titleVi: 'An ninh hàng không & Can thiệp bất hợp pháp',
    focus: 'Hành khách gây rối (Air rage), can thiệp bất hợp pháp, chuyển giao giữa các phân khu ACC & câu tường thuật',
    vocab: [
      { term: 'unlawful interference', en: 'Illegal acts threatening civil aviation security, e.g. attempting to enter cockpit', vi: 'Hành vi can thiệp bất hợp pháp vào hoạt động bay', ex: 'Understand you have an unlawful interference; say persons and fuel.' },
      { term: 'air rage', en: 'Violent or disruptive behaviour by passengers during a flight', vi: 'Hành vi nổi nóng, gây rối mất kiểm soát trên máy bay', ex: 'Excessive alcohol is a common trigger for air rage incidents.' },
      { term: 'restrain', en: 'To physically hold back a violent person for safety', vi: 'Khống chế, giữ chặt người gây rối', ex: 'Cabin crew had to restrain the aggressive passenger with plasticuffs.' },
      { term: 'unruly / agitated', en: 'Difficult to control / upset and behaving violently', vi: 'Mất kiểm soát, hung hăng / kích động mạnh', ex: 'We are diverting due to a very agitated and unruly passenger.' },
      { term: 'divert', en: 'To change route and land at a different airport than planned', vi: 'Chuyển hướng hạ cánh xuống sân bay khác', ex: 'Request a diversion to the nearest suitable airfield.' },
      { term: 'secondary screening', en: 'Additional physical/baggage/police inspection of a suspicious passenger', vi: 'Kiểm tra an ninh tăng cường (vòng 2)', ex: 'Officers can send suspicious passengers to secondary screening.' },
      { term: 'behavioural profiling', en: 'Observing physical signs of stress or deception in passengers', vi: 'Nhận diện hành vi bất thường của hành khách', ex: 'Airport security uses behavioural profiling alongside X-ray scanners.' },
      { term: 'handover / pass on request', en: 'Transferring control and critical flight details to the next ATC sector', vi: 'Bàn giao kiểm soát tàu bay sang đài/phân khu kế tiếp', ex: 'Contact Inchon Control on 123.6; I’ll pass on your request.' }
    ],
    phrases: [
      { phrase: 'Understand you have an unlawful interference.', usage: 'KSV xác nhận tình huống can thiệp bất hợp pháp (Squawk 7500)', vi: 'Rõ anh đang có tình huống can thiệp bất hợp pháp.' },
      { phrase: 'We need medical and security services ready on arrival.', usage: 'Yêu cầu lực lượng y tế và an ninh đón sẵn tại sân bay', vi: 'Chúng tôi cần lực lượng y tế và an ninh sẵn sàng khi hạ cánh.' },
      { phrase: 'Contact Inchon Control on 123.6. I’ll advise them of your situation.', usage: 'Chuyển tần số và báo trước tình huống khẩn nguy cho đài kế tiếp', vi: 'Liên lạc Kiểm soát Inchon trên tần số 123.6. Tôi sẽ báo trước tình huống của anh.' },
      { phrase: 'The crew told me there were injuries and asked to descend.', usage: 'Câu tường thuật khi KSV bàn giao thông tin giữa các đài ACC', vi: 'Tổ bay báo có người bị thương và xin hạ độ cao.' }
    ],
    scenario: {
      title: 'Hành khách tấn công vào buồng lái – Bàn giao ACC Tokyo sang Inchon (Script 38-39)',
      callsign: 'Interflight 547',
      position: 'Tokyo ACC → Inchon ACC',
      lines: [
        { role: 'PILOT', text: 'Centre. Interflight 547. A passenger has attempted to enter the flight deck and attacked cabin crew. Request diversion to nearest airfield.' },
        { role: 'ATC', text: 'Interflight 547. Understand you have an unlawful interference. Please say fuel and persons on board.' },
        { role: 'PILOT', text: '178 persons and four hours of fuel remaining. Can we descend to nearest available aerodrome? Medical and security services ready.' },
        { role: 'ATC', text: 'Interflight 547. Contact Inchon Control on 123.6. I’ll advise them of your situation and pass on your request.' },
        { role: 'ATC', text: '(Handover) Hello Inchon, Tokyo ACC here. B757 Interflight 547, FL 340, squawking 1243. Crew reported an attempted cockpit entry and injuries; they request descent and medical/security ready.' }
      ]
    },
    quiz: [
      { q: 'Khi tàu bay có hành khách tìm cách đột nhập buồng lái, tình huống này được gọi theo thuật ngữ ICAO là gì?', opts: ['Runway incursion', 'Unlawful interference', 'Airspace congestion', 'Fuel starvation'], ans: 1, exp: 'Unlawful interference = hành vi can thiệp bất hợp pháp.' },
      { q: 'Khi bàn giao chuyến bay gặp sự cố sang phân khu ACC kế tiếp (ví dụ Tokyo sang Inchon), KSV cần làm gì?', opts: ['Để phi công tự giải thích lại từ đầu', 'Báo trước tình huống, mã squawk, người bị thương và yêu cầu của tổ bay cho đài kế tiếp', 'Tắt màn hình radar', 'Yêu cầu tàu bay bay chờ vô thời hạn'], ans: 1, exp: 'Unit 12 Script 39 minh họa rõ KSV Tokyo gọi phối hợp trực tiếp với Inchon ACC để bàn giao toàn bộ thông tin.' },
      { q: 'Động từ nào diễn tả việc dùng dây khóa nhựa (plasticuffs) khống chế hành khách gây rối?', opts: ['Divert', 'Restrain', 'Transmit', 'Rotate'], ans: 1, exp: 'Restrain = khống chế, giữ chặt đối tượng gây rối.' }
    ]
  }
];
