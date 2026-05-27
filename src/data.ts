import { Notice, College, GlobalProgram, Book, StudyRoom, CampusBuilding } from './types';

export const NOTICES: Notice[] = [
  {
    id: 'notice-1',
    category: '학사',
    title: '2024학년도 하계 방학 집중이수제 운영 안내',
    content: `2024학년도 하계 방학 집중이수제 수업 운영에 대하여 다음과 같이 안내하오니 학업 이수에 참고하시기 바랍니다.

1. 운영 기간: 2024.06.24.(월) ~ 2024.07.12.(금) [3주간, 주말 제외]
2. 대상 교과목: 하계 방학 중 개설되는 전공 및 교양 집중교과목
3. 수강 신청 기간: 2024.05.29.(수) 10:00 ~ 2024.06.02.(일) 17:00
4. 수강료 납부: 2024.06.05.(수) ~ 2024.06.07.(금) 신한은행 전국 지점
5. 유의 사항:
  - 집중이수제 교과목은 최대 6학점까지 신청 가능합니다.
  - 이수 시간은 총 15시간(1학점 기준) 또는 30시간(2학점 기준)으로 압축하여 진행됩니다.
  
문의처: 교무처 학사지원팀 (043-229-8014)`,
    date: '2024.05.24',
    author: '교무처 학사지원팀',
    views: 1240,
    important: true,
  },
  {
    id: 'notice-2',
    category: '장학',
    title: '국가장학금 I·II유형 통합 신청 안내',
    content: `한국장학재단에서 주관하는 2024학년도 2학기 1차 국가장학금 신청 안내를 공지합니다. 기간 내 반드시 신청하여 장학금 수혜에 누락이 발생하지 않도록 유의하시기 바랍니다.

1. 신청 대상: 재학생, 신입생, 편입생, 재입학생, 복학생 등 모든 대학생
   - 재학생은 반드시 1차 신청 기간에 신청하여야 함 (2차 신청자는 구제신청서 제출 필요)
2. 신청 기간: 2024.05.21.(화) 09:00 ~ 2024.06.20.(목) 18:00
3. 서류 제출 및 가구원 동의 기간: 2024.05.21.(화) 09:00 ~ 2024.06.27.(목) 18:00
4. 신청 방법: 한국장학재단 홈페이지 (www.kosaf.go.kr) 또는 모바일 앱 신청
5. 지원 자격: 직전 학기 12학점 이수 및 백분위 80점(C학점) 이상 (기초/차상위 등 예외 적용 가능)

문의처: 한국장학재단 콜센터 (1599-2000) 및 학생처 장학지원팀 (043-229-8022)`,
    date: '2024.05.22',
    author: '학생처 장학지원팀',
    views: 980,
    important: true,
  },
  {
    id: 'notice-3',
    category: '일반',
    title: '중앙도서관 24시간 열람실 운영시간 변경 공고',
    content: `기말고사 기간 학생 편의 지원 및 면학 분위기 조성을 위해 중앙도서관 24시간 특별 열람실 임시 연장 운영 및 정기 소독 일정을 안내합니다.

1. 열람실 임시 개방 연장 기간: 2024.06.03.(월) ~ 2024.06.21.(금)
2. 대상 구역: 중앙도서관 2층 제1열람실 및 제2열람실 (총 540석)
3. 입장 안내: 모바일 학생증(앱) 바코드를 태그하여 좌석 배정기에서 예약을 마치신 후 입실할 수 있습니다.
4. 클리닝 및 정기 소독 시간: 매주 토요일 오전 08:00 ~ 12:00 (이 시간 동안은 입실이 통제됩니다)
5. 준수 사항:
  - 열람실 내 개인 소지품 방치 금지 (도난 주의)
  - 마스크 착용 권장 및 정숙 유지 필수
  - 캔 음료나 텀블러를 제외한 음식물 반입 엄금

문의처: 중앙도서관 학술정보운영팀 (043-229-8742)`,
    date: '2024.05.20',
    author: '중앙도서관',
    views: 855,
  },
  {
    id: 'notice-4',
    category: '행사',
    title: '2024 청주대학교 봄 대동제 [우암대동제] 일정 및 안전 안내',
    content: `청주대학교 학우 여러분들이 손꼽아 기다리던 2024학년도 우암 대동제 축제 라인업 및 구역별 안전 수칙을 공지합니다! 낭만과 열정이 가득한 청주대학교 축제를 마음껏 즐기시길 바랍니다.

1. 축제명: 2024 우암대동제 "가장 빛나는 청춘의 한 페이지"
2. 축제 기간: 2024.05.29.(수) ~ 2024.05.31.(금) [3일간]
3. 장소: 종합운동장 특설무대 및 대운동장 일원
4. 주 무대 초청 아티스트 라인업:
   - 1일차 (5/29): 권은비, 비비 (BIBI)
   - 2일차 (5/30): 잔나비, 실리카겔
   - 3일차 (5/31): 싸이 (PSY), 청하
5. 안전 통제 안내:
   - 무대 앞 '스탠딩존'은 오후 5시부터 모바일 학생증 지참 학생에 한하여 우선 입장 가능합니다.
   - 외부 차량의 교내 출입이 제한 및 주차가 통제되오니 대중교통을 이용해 주시기 바랍니다.
   - 늦은 시간 귀가 시 안전을 위해 총학생회 기동순찰단이 상시 정찰 예정입니다.

문의처: 제57대 총학생회 (043-229-8901)`,
    date: '2024.05.18',
    author: '대동제 총학생회',
    views: 3120,
    important: true,
  },
  {
    id: 'notice-5',
    category: '학사',
    title: '2024학년도 1학기 성적 열람 및 이의신청 정정 기간 안내',
    content: `2024학년도 1학기 성적 공시 및 이의신청에 관련한 자세한 사항을 안내해 드립니다. 성적 열람 후 정정 사유가 있는 학생은 정해진 기한 내에 담당 교수님께 정정을 요청하시기 바랍니다.

1. 성적 입력 기간: 2024.06.10.(월) ~ 2024.06.21.(금)
2. 학생 성적 열람 및 이의신청 기간: 2024.06.24.(월) 09:00 ~ 2024.06.28.(금) 18:00
3. 열람 조건: 학생 본인이 수강한 전 강좌 '강의평가'를 100% 완료한 경우에만 성적 조회가 가능합니다.
4. 신청 방법: 통합정보시스템 로그인 -> 학사행정 -> 성적관리 -> 당해학기 성적 조회 -> 이의신청 버튼 클릭
5. 성적 확정 및 성적증명서 발급 개시일: 2024.07.03.(수) 09:00부터

문의처: 교무지원과 성적 담당 (043-229-8016)`,
    date: '2024.05.15',
    author: '교무처 학사지원팀',
    views: 1840,
  }
];

export const COLLEGES: College[] = [
  {
    id: 'humanities',
    name: '인문사회대학',
    engName: 'Humanities',
    iconName: 'history_edu',
    description: '인간과 사회에 대한 깊이 있는 통찰을 바탕으로 인류 문화 발전에 기여할 창의적 글로벌 인재를 길러냅니다.',
    majors: ['국어국문학과', '영어영문학과', '문헌정보학과', '법학과', '행정학과', '미디어콘텐츠제작학과'],
    buildingNo: '인문대학교사(03관)',
    location: '인문관 2층 행정실 204호',
    phone: '043-229-8100'
  },
  {
    id: 'business',
    name: '비즈니스대학',
    engName: 'Business',
    iconName: 'payments',
    description: '글로벌 경제 환경을 선도하는 실무형 비즈니스 전문 인프라와 기업가 정신을 탑재한 미래 경제의 핵심 리더를 육성합니다.',
    majors: ['경영학과', '회계학과', '무역학과', '경제학과', '호텔경영학과', '광고홍보학과'],
    buildingNo: '경상대학교사(04관)',
    location: '경상관 1층 행정실 102호',
    phone: '043-229-8200'
  },
  {
    id: 'engineering',
    name: '공과대학',
    engName: 'Engineering',
    iconName: 'precision_manufacturing',
    description: '4차 산업혁명의 주역이 될 원천 기술 역량과 융복합적 문제 해결 능력을 겸비한 미래 융합형 공학 기술자를 육성합니다.',
    majors: ['컴퓨터공학과', '소프트웨어융합학과', '전자공학과', '건축학과', '토목공학과', '반도체융합공학과'],
    buildingNo: '공과대학교사(05관)',
    location: '공학관 2층 행정실 201호',
    phone: '043-229-8300'
  },
  {
    id: 'arts',
    name: '예술대학',
    engName: 'Arts',
    iconName: 'palette',
    description: '예술적 가치와 미학적 표현을 탐색하고, 시각, 공간, 공연 문화 전반을 창조적으로 조각할 전문 예술가를 키웁니다.',
    majors: ['산업디자인학과', '시각디자인학과', '영화영상학과', '연극학과', '디지털미디어디자인학과'],
    buildingNo: '예술대학교사(06관)',
    location: '예술관 1층 행정실 106호',
    phone: '043-229-8400'
  }
];

export const GLOBAL_PROGRAMS: GlobalProgram[] = [
  {
    id: 'prog-1',
    title: '교환학생 프로그램',
    description: '세계 30개국 150개 명문 대학과의 교류 협정',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwNejfKgheOcdCYZgLxS-c3Q6i85zMq9GMKQHgyPSTvtgXYsWUldKu4ssZd_vtsjo7AQZNBbjx6cZi5CiEqspeJONw_p2w2btFIOMx5Hq4TXaGg66BjMXS8aX9s7goDoUgsKJepFatzruSW6Qk1hA9qS1jwyc22W6qfigeRqe79auE5Zt7kILkVHrxpOl9aK4BcTuvdFlvsITiNn-AMXzSdVEZGGUDZjbyzoxZhRi6k8R6f4DFuXyTmQeQdozaqR_WLo_pm1KQDDv3',
    details: '교환학생 프로그램은 우리 대학과 상호 학술 교류 협정을 맺은 해외 자매 대학에 한 학기 혹은 일년 동안 파견되어 취득한 학점을 본교 학점으로 인정받는 글로벌 리더 육성 제도의 대표 주자입니다. 학비 감면 및 장학 혜택이 주어집니다.',
    period: '매 학기 파견 (3월 또는 9월 입학)',
    target: '본교 2학기 이상 수료자 (평점 3.0 이상 및 공인 정기 어학 지수 보유자)'
  },
  {
    id: 'prog-2',
    title: '어학연수 프로그램',
    description: '방학 중 집중 어학 연수 및 현지 문화 체험',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALx4jH_k6T-jYzZPJHoskUMeaQLPzdSX5m4nCOnlN9y-xImMIPID17xq0SOM4Gr-wBCzF-mWridiuXFU8u0wVi58ESe-r3n8A5gzE0hdJS2r9xxBoloVxs7RJjArmu-gm58U4lbhhE5a6ThSsXQ1fAA7KFtf_ju8ACfaA8aOPWzmL9eo6pIUwsswoVvsgpM89MWlnlBOlsHwzddwQC2g1ESlywStWg25bvVQcnQsb9bPZU_ls9joducG16gYyPS3KGD6mTfm9MAKq-',
    details: '방학 기간을 활용하여 미국, 캐나다, 영국, 필리핀 등 영어권 국가 및 중국, 일본의 명문 부설 어학기관에서 4~8주간 집중 어학 수준별 클래스를 수강하며 글로벌 어학 감각을 기르고 학점(현장 실습 또는 특별선택 학점)을 획득합니다.',
    period: '하계/동계 방학 집중 운영 (4주~8주 코스)',
    target: '본교 재학생 및 휴학생 중 국제교류처 면접 합격자'
  }
];

export const BOOKS: Book[] = [
  {
    id: 'book-1',
    title: '클린 코드(Clean Code)',
    author: '로버트 C. 마틴',
    publisher: '인사이트',
    year: '2019',
    callNumber: '005.1 마832ㅋ',
    location: '3층 제3자료실(기술과학군)',
    available: true
  },
  {
    id: 'book-2',
    title: '정의란 무엇인가',
    author: '마이클 샌델',
    publisher: '김영사',
    year: '2014',
    callNumber: '172.2 샌f',
    location: '2층 제1자료실(문학/사회)',
    available: false
  },
  {
    id: 'book-3',
    title: '사피엔스',
    author: '유발 하라리',
    publisher: '김영사',
    year: '2015',
    callNumber: '909 하218ㅅ',
    location: '2층 제2자료실(역사/철학)',
    available: true
  },
  {
    id: 'book-4',
    title: '토지 1',
    author: '박경리',
    publisher: '다산책방',
    year: '2018',
    callNumber: '811.36 박379ㅌ 1',
    location: '2층 제1자료실(문학/사회)',
    available: true
  },
  {
    id: 'book-5',
    title: '도파민네이션',
    author: '애나 렘키',
    publisher: '흐름출판',
    year: '2022',
    callNumber: '516.8 렘231ㄷ',
    location: '3층 제3자료실(기술과학군)',
    available: true
  },
  {
    id: 'book-6',
    title: '트렌드 코리아 2024',
    author: '김난도',
    publisher: '미래의창',
    year: '2023',
    callNumber: '320.1 김b2024',
    location: '2xl 제1자료실(문학/사회)',
    available: false
  },
  {
    id: 'book-7',
    title: '모던 자바스크립트 Deep Dive',
    author: '이웅모',
    publisher: '위키북스',
    year: '2020',
    callNumber: '005.13 이b97',
    location: '3층 제3자료실(기술과학군)',
    available: true
  },
  {
    id: 'book-8',
    title: '프로젝트 해일메리',
    author: '앤디 위어',
    publisher: 'RHK',
    year: '2021',
    callNumber: '843 위754ㅍ',
    location: '2층 제1자료실(문학/사회)',
    available: true
  }
];

export const STUDY_ROOMS: StudyRoom[] = [
  {
    id: 'room-1',
    name: '스터디룸 A (4인용)',
    capacity: 4,
    availableTimes: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'],
    reservedTimes: [
      { time: '09:00', user: '홍길동' },
      { time: '13:00', user: '최동욱' }
    ]
  },
  {
    id: 'room-2',
    name: '스터디룸 B (6인용)',
    capacity: 6,
    availableTimes: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'],
    reservedTimes: [
      { time: '11:00', user: '이민지' },
      { time: '15:00', user: '김철수' }
    ]
  },
  {
    id: 'room-3',
    name: '세미나실 (12인용)',
    capacity: 12,
    availableTimes: ['10:00', '13:00', '16:00', '19:00'],
    reservedTimes: [
      { time: '16:00', user: '컴퓨터공학과 학회' }
    ]
  }
];

export const BUILDINGS: CampusBuilding[] = [
  {
    id: 'b-1',
    name: '대학본부(본관)',
    number: '01',
    description: '청주대학교의 행정 중심지로 교무처, 학생처, 기획처, 총장실 등이 모여 있습니다.',
    coordinateX: 50,
    coordinateY: 28,
    floors: [
      { floor: '1층', facilities: ['학사지원팀', '출납팀', '종합민원창구', '신한은행 청주대점'] },
      { floor: '2층', facilities: ['교무처장실', '기획처', '대회의실', '이사장실'] },
      { floor: '3층', facilities: ['총장실', '기획평가팀', '홍보실'] }
    ]
  },
  {
    id: 'b-2',
    name: '중앙도서관',
    number: '02',
    description: '최첨단 스마트 도서관으로 100만 권 이상의 장서와 멀티미디어 존, 24시간 특별 열람실이 구성되어 있습니다.',
    coordinateX: 42,
    coordinateY: 48,
    floors: [
      { floor: '1층', facilities: ['제1, 2 스마트열람실', '북카페', '보존서고', '무인반납기'] },
      { floor: '2층', facilities: ['제1, 2 자료실 (인문/예술/소설관)', '대출/반납 정기데스크'] },
      { floor: '3층', facilities: ['제3 자료실 (자연과학/기술공학)', '스터디룸 A, B', '세미나콤플렉스'] },
      { floor: '4층', facilities: ['멀티미디어 제작실', '디지털 라운지', '학술논문검색실'] }
    ]
  },
  {
    id: 'b-3',
    name: '인문사회대학관(인문관)',
    number: '03',
    description: '인문사회대학 소속 학과들의 강의실, 연구실, 연구원, 행정실이 소재한 역사 깊은 석조건물입니다.',
    coordinateX: 25,
    coordinateY: 35,
    floors: [
      { floor: 'B1층', facilities: ['학생 동아리실', '인문과 학생회방', '소극장'] },
      { floor: '1층', facilities: ['인문 어학 세미나실', '영어영문학과 실습실'] },
      { floor: '2층', facilities: ['인문사회대 통합 행정실(204호)', '강의실 201호 ~ 215호'] },
      { floor: '3층', facilities: ['교수 연구실', '소회의연구실'] }
    ]
  },
  {
    id: 'b-4',
    name: '비즈니스대학관(경상관)',
    number: '04',
    description: '경영학과, 경제학과, 무역학과 등의 첨단 복합식 멀티캠퍼스 교육 인프라를 제공합니다.',
    coordinateX: 70,
    coordinateY: 32,
    floors: [
      { floor: '1층', facilities: ['비즈니스대학 행정실', '경영학 실습실', 'Global Seminar Room'] },
      { floor: '2층', facilities: ['모의 주식 거래 실습실', '첨단 강의실 201 ~ 220호'] },
      { floor: '3층', facilities: ['경영대학원 강의실', '세무연구실'] }
    ]
  },
  {
    id: 'b-5',
    name: '공과대학관(공학관)',
    number: '05',
    description: '컴퓨터 하드웨어, 소프트웨어 실습, 반도체 가스 장비 및 토목 엔지니어링 실험 동이 구비되어 있습니다.',
    coordinateX: 30,
    coordinateY: 65,
    floors: [
      { floor: '1층', facilities: ['공과대학 통합행정실', 'OS융합실습실', '로봇제어연구실'] },
      { floor: '2층', facilities: ['CAD/HCI 종합디자인실', '서버 네트워크 센터'] },
      { floor: '3층', facilities: ['반도체 크린룸 실습실', '공학 자강열람실'] }
    ]
  },
  {
    id: 'b-6',
    name: '예술대학관(예술관)',
    number: '06',
    description: '연기연습실, 조소 및 조형 실습 시설, 대형 갤러리 전시홀이 완비된 예술가 육성의 장입니다.',
    coordinateX: 82,
    coordinateY: 58,
    floors: [
      { floor: '1층', facilities: ['청주대 아트홀 전시실', '예술대 통합행정실', '영화 촬영 기자재실'] },
      { floor: '2층', facilities: ['실용음악 실습실', '산업디자인 창작 스튜디오'] },
      { floor: '3층', facilities: ['연극영화과 소극장', '시각디자인 드로잉실', '모션 캡쳐 룸'] }
    ]
  },
  {
    id: 'b-7',
    name: '학생회관',
    number: '07',
    description: '동아리연합회, 보건실, 우체국, 문구사, 학생 식당 등 복지 문화 상업 편의 공간입니다.',
    coordinateX: 58,
    coordinateY: 55,
    floors: [
      { floor: '1층', facilities: ['학부생 통합 중앙식당', 'CU 편의점', '안경점', '서점', '보건 진료실'] },
      { floor: '2층', facilities: ['총학생회 사무실', '학생복지팀', '우제국 대행소', '신한은행 현금지급기'] },
      { floor: '3층', facilities: ['동아리 연합방 (락밴드, 로타랙트, 산악회 등)'] }
    ]
  }
];
