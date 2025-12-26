// ✅ SubTop에서 쓸 데이터 타입
export type SubTopData = {
  title: string;
  subTitle?: string;
  desc?: string;
  bgKey: string;
  white?: boolean;
  size?: string;
  center?: boolean;
};

export const subTopDataMap: Record<string, SubTopData> = {
  'about/clinic': {
    title: 'Gold J Clinic',
    subTitle: '골드제이의원',
    desc: '손끝에 담긴 진심이 완성하는 아름다운 순간 \n 골드제이에서 당신의 가장 빛나는 시간을 경험하세요.',
    bgKey: 'clinic',
    white: true,
    size: 'small',
    center: true,
  },

  'about/doctors': {
    title: 'Gold J Clinic',
    subTitle: '의료진 소개',
    desc: '풍부한 임상 경험과 감각적인 안목으로 \n 아름다움을 디자인하는 GJ 의료진입니다.',
    bgKey: 'doctors',
    white: true,
    size: 'small',
    center: true,
  },

  'about/interior': {
    title: 'Gold J Clinic',
    subTitle: '둘러보기',
    desc: '오직 당신에게만 집중하는 공간의 미학',
    bgKey: 'interior',
    white: true,
    size: 'small',
    center: true,
  },

  'about/location': {
    title: 'Gold J Clinic',
    subTitle: '진료안내 및 오시는 길',
    desc: '편안하고 정확한 방문을 위한 모든 정보를 확인하세요',
    bgKey: 'location',
    white: true,
    size: 'small',
    center: true,
  },

  'about/equipment': {
    title: 'Gold J Clinic',
    subTitle: '보유장비',
    desc: '골드제이는 정확한 진단과 최적의 시술을 위한\n 국내외 프리미엄 장비 시스템을 구축했습니다',
    bgKey: 'equipment',
    white: true,
    size: 'small',
    center: true,
  },
  'about/academic-press': {
    title: 'Gold J Clinic',
    subTitle: '학술활동 & 언론보도',
    desc: '골드제이의원은 학술 활동과 연구를 지속하며 \n 전문성을 높이고 있습니다.',
    bgKey: 'academic-press',
    white: true, 
    size: 'small',
    center: true,
  },

  // 리프팅
  'lifting/signature/scan-ulthera': {
    title: 'Scan Ulthera',
    subTitle: '스캔 울쎄라',
    desc: '진단 초음파로 한 번, 울쎄라로 정확하게 두 번 \n 두단계로 완성되는 차별화된 탄력',
    bgKey: 'scan-ulthera',
    white: false,
    size: 'small',
    center: false,
  },

  'lifting/signature/thermage-flx': {
    title: 'Thermage FLX',
    subTitle: '웜엄 써마지 FLX',
    desc: '개별 맞춤 디자인으로, 섬세한 결과의 차이를 만들다 \n 독자적인 웜업 써마지 FLX 프로그램 적용',
    bgKey: 'thermage-flx',
    white: false,
    size: 'small',
    center: false,
  },

  'lifting/signature/tiverook': {
    title: 'TIVEROOK',
    subTitle: '티베룩',
    desc: '즉각적인 리프팅과 장기적 탄력 개선을 동시에 \n 오직 골드제이에서만 만날 수 있는 시그니처 프로그램',
    bgKey: 'tiverook',
    white: false,
    size: 'large',
    center: false,
  },

  'lifting/signature/tuneverook': {
    title: 'TUNEVEROOK',
    subTitle: '튠베룩',
    desc: '전반적인 피부탄력 개선과 꺼진 볼륨회복을 동시에 \n 오직 골드제이에서만 만날 수 있는 시그니처 프로그램',
    bgKey: 'tuneverook',
    white: false,
    size: 'large',
    center: false,
  },

  'lifting/standard/titanium': {
    title: 'Titanium Lifting',
    subTitle: '티타늄 리프팅',
    desc: '피부 자극은 줄이면서 지방세포 사멸 & 콜라겐 생성을 동시에',
    bgKey: 'titanium',
    white: false,
    size: 'large',
    center: false,
  },

  'lifting/standard/tuneface': {
    title: 'Titanium Lifting',
    subTitle: '튠페이스 리프팅',
    desc: '효과적 콜라겐 생성으로 주름과 탄력까지 한번에',
    bgKey: 'tuneface',
    white: false,
    size: 'large',
    center: false,
  },

  'lifting/standard/inmode': {
    title: 'INMODE',
    subTitle: '인모드',
    desc: '강력한 열자극으로 지방세포 사멸, 콜라겐 생성까지 동시에',
    bgKey: 'inmode',
    white: false,
    size: 'large',
    center: false,
  },

  'lifting/standard/linearz': {
    title: 'LINEARZ',
    subTitle: '리니어지',
    desc: '빈틈없이 타이트하게! 피부층 맞춤 초음파 리프팅',
    bgKey: 'linearz',
    white: false,
    size: 'large',
    center: false,
  },

  'lifting/standard/oligio': {
    title: 'Oligio Lifting',
    subTitle: '올리지오 리프팅',
    desc: '겉은 조여주고 속은 채우는 강력한 콜라겐 리프팅',
    bgKey: 'oligio',
    white: false,
    size: 'large',
    center: false,
  },

  'lifting/standard/revinas': {
    title: 'REVINAS',
    subTitle: '레비나스',
    desc: '리프팅의 핵심 근막에 집중하다',
    bgKey: 'revinas',
    white: false,
    size: 'large',
    center: false,
  },

  // 필러
  'filler/signature/touchup-kiss': {
    title: 'Touchup Kiss',
    subTitle: '터치업 키스',
    desc: '골드제이 × UPGRADE LIP 프로그램',
    bgKey: 'touchup-kiss',
    white: true,
    size: 'small',
    center: true,
  },

  'filler/signature/bright-eyes': {
    title: 'Bright Eyes',
    subTitle: '브라이트 아이즈',
    desc: '오직 나만을 위한 눈가 개선 프로젝트',
    bgKey: 'bright-eyes',
    white: true,
    size: 'small',
    center: true,
  },

  'filler/signature/custom-forehead': {
    title: 'Custom Forehead Filler',
    subTitle: '커스텀 이마 필러',
    desc: '고품질 원료로 어느 각도에서도 자신있게 ',
    bgKey: 'custom-forehead',
    white: true,
    size: 'small',
    center: true,
  },

  'filler/standard/lip': {
    title: 'Lip filler',
    subTitle: '가로확장 입술필러',
    desc: '고품질 원료로 매력적인 입술라인',
    bgKey: 'lip',
    white: true,
    size: 'small',
    center: true,
  },

  'filler/standard/eye': {
    title: 'Eye filler',
    subTitle: '커스텀 눈밑필러',
    desc: '오직 나만을 위한 눈가 개선 프로젝트',
    bgKey: 'eye',
    white: true,
    size: 'small',
    center: true,
  },

  'filler/standard/ear': {
    title: 'Ear filler',
    subTitle: '엘프귀 필러',
    desc: '섬세한 곡선으로 완성하는 세련된 귀 윤곽',
    bgKey: 'ear',
    white: true,
    size: 'small',
    center: true,
  },

  'filler/standard/neck': {
    title: 'Neck filler',
    subTitle: '목주름 지우개',
    desc: '복합 솔루션으로 감쪽같이 나이테를 지우다',
    bgKey: 'neck',
    white: true,
    size: 'small',
    center: true,
  },

  // 밸런스 리프팅
  'age-reset/signature/balance-lifting': {
    title: 'Balance Lifting',
    subTitle: '밸런스 리프팅',
    desc: '즉각적으로 볼륨과 탄력을 개선하는',
    bgKey: 'balance-lifting',
    white: true,
    size: 'small',
    center: true,
  },

  'age-reset/signature/glow-fit-eyes': {
    title: 'Glow Fit Eyes',
    subTitle: '글로우핏 아이즈',
    desc: '눈가 주변부 에이지 리셋 솔루션',
    bgKey: 'glow-fit-eyes',
    white: true,
    size: 'small',
    center: true,
  },

  'age-reset/signature/balanced-smile': {
    title: 'Balanced Smile',
    subTitle: '밸런스드 스마일',
    desc: '입가 주변부 에이지 리셋 솔루션',
    bgKey: 'balanced-smile',
    white: true,
    size: 'small',
    center: true,
  },

  'age-reset/standard/gj-collagen-center': {
    title: 'GJ Collagen Center',
    subTitle: 'GJ 콜라겐 센터',
    desc: '콜라겐의 기준 , 골드제이에서 다시 세워집니다.',
    bgKey: 'gj-collagen-center',
    white: true,
    size: 'small',
    center: true,
  },

  'age-reset/standard/radiesse': {
    title: 'RADIESSE',
    subTitle: '레디어스',
    desc: '피부 깊은 층부터 차오르는 탄력 \n 1형과 3형 콜라겐을 동시에 활성화하는 골드제이 레디어스',
    bgKey: 'radiesse',
    white: true,
    size: 'small',
    center: true,
  },

  'age-reset/standard/sculptra': {
    title: 'SCULPTRA',
    subTitle: '스컬트라',
    desc: '스컬트라는 미국FDA승인 유럽 CE 인증 한국 식약처 허가를 \n 동시에 받은 글로벌 브랜드 입니다',
    bgKey: 'sculptra',
    white: true,
    size: 'small',
    center: true,
  },

  'age-reset/standard/juvelook': {
    title: 'JUVE LOOK',
    subTitle: '쥬베룩',
    desc: '다공성 망상 구조 PDLLA 성분 \n 피부 속부터 꽉 채우는 골드제이 쥬베룩 Technology',
    bgKey: 'juvelook',
    white: true,
    size: 'small',
    center: true,
  },

  'age-reset/standard/cell-anti-aging': {
    title: 'Cellular Anti-Aging',
    subTitle: '셀 안티에이징',
    desc: '시간이 지나며 무너진 피부 균형을, \n 스스로 회복할 수 있도록 돕는 셀 안티에이징 프로그램',
    bgKey: 'cell-anti-aging',
    white: true,
    size: 'small',
    center: true,
  },

  'age-reset/standard/elravie-re2o': {
    title: 'ELRAVIE RE2O',
    subTitle: '엘라비에 리투오',
    desc: '순수 콜라겐과 엘라스틴을 함유한 \n 올인원 스킨부스터',
    bgKey: 'elravie-re2o',
    white: true,
    size: 'small',
    center: true,
  },

  // 피부교정
  'skin/signature/triple-glow': {
    title: 'The Golden Formula',
    subTitle: '트리플 글로우',
    desc: '3중 광채 솔루션으로 은은하게 지속되는 꿀광 피부',
    bgKey: 'triple-glow',
    white: true,
    size: 'small',
    center: true,
  },

  'skin/signature/hydra-facial': {
    title: 'The Golden Formula',
    subTitle: '하이드라페이셜',
    desc: '할리우드 광채시술, 내 생에 최고의 피부로의 변화 단 30분',
    bgKey: 'hydra-facial',
    white: true,
    size: 'small',
    center: true,
  },

  'skin/signature/geneo-x': {
    title: 'The Golden Formula',
    subTitle: '제네오엑스',
    desc: '프리미엄 커스텀 산소케어, NEW 3단계 페이셜 트리트먼트',
    bgKey: 'geneo-x',
    white: true,
    size: 'small',
    center: true,
  },

  'skin/signature/omnivore': {
    title: 'The Golden Formula',
    subTitle: '옴니보어 프로그램',
    desc: '당신의 피부가 원하는 모든 것을 담은 단 하나의 솔루션',
    bgKey: 'omnivore',
    white: true,
    size: 'small',
    center: true,
  },

  'skin/standard/custom-skin-clinic': {
    title: 'The Golden Formula',
    subTitle: '커스텀 색소',
    desc: '내 색소의 종류와 깊이에 맞춘 1:1 프로그램',
    bgKey: 'custom-skin-clinic',
    white: true,
    size: 'small',
    center: true,
  },

  'skin/standard/acne-scars': {
    title: 'The Golden Formula',
    subTitle: '여드름/흉터 치료',
    desc: '여드름의 피지선 원인과 흉터의 깊이까지 골드제이의 맞춤 해결 치료',
    bgKey: 'acne-scars',
    white: true,
    size: 'small',
    center: true,
  },

  'skin/standard/custom-skinbooster': {
    title: 'The Golden Formula',
    subTitle: '커스텀 스킨 부스터',
    desc: '피부 속부터 채워지는 콜라겐 부스터',
    bgKey: 'custom-skinbooster',
    white: true,
    size: 'small',
    center: true,
  },

  // 골드컷
  'gold-cut/premium': {
    title: 'Gold Cut',
    subTitle: '프리미엄 지방분해 솔루션',
    desc: '체중이 아닌 라인을 디자인하다',
    bgKey: 'premium',
    white: true,
    size: 'small',
    center: true,
  },

  // 칼럼
  "column": {
    title: 'Column',
    subTitle: '칼럼',
    desc: '환자 한 분, 한 분에게 전하고 싶은 정확한 정보와 \n 진정성 있는 시술 이야기를 전합니다.',
    bgKey: 'column',
    white: true,
    size: 'small',
    center: true,
  },

  'column/1': {
    title: 'Column',
    subTitle: '칼럼',
    desc: '환자 한 분, 한 분에게 전하고 싶은 정확한 정보와 \n 진정성 있는 시술 이야기를 전합니다.',
    bgKey: 'column',
    white: true,
    size: 'small',
    center: false,
  },

  // 프로모션
  "promotion": {
    title: 'Promotion',
    subTitle: '프로모션',
    desc: '당신의 아름다움을 디자인하는 순간, \n 골드제이 프로모션을 만나보세요.',
    bgKey: 'promotion',
    white: true,
    size: 'small',
    center: true,
  },

  'promotion/1': {
    title: 'Promotion',
    subTitle: '프로모션',
    desc: '당신의 아름다움을 디자인하는 순간, \n 골드제이 프로모션을 만나보세요.',
    bgKey: 'promotion',
    white: true,
    size: 'small',
    center: false,
  },

  // 후기
  review: {
    title: 'Before & After',
    subTitle: '비포에프터',
    desc: '골드제이의원의 시그니처 노하우로 \n 완성된 실제 시술 결과를 보여드립니다.',
    bgKey: 'review',
    white: true,
    size: 'small',
    center: true,
  },
};
