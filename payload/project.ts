import { IProject } from '../component/project/IProject';

const project: IProject.Payload = {
  disable: false,
  list: [
    {
      title: 'A.Map · 업무별 AI Agent 탐색과 중복 검토',
      startedAt: '2026-11',
      endedAt: '2026-12',
      where: 'SK AX SKALA 최종 팀 프로젝트',
      descriptions: [
        {
          weight: 'SEMI_BOLD',
          content: '담당 · 중복 판정 API 초기 버전 설계·구현, 검색 결과 지도와 대시보드 개발',
        },
        {
          content:
            '일부 기능이 겹친다는 이유로 두 Agent 전체를 중복으로 분류하지 않도록 후보 선별과 원문 검토를 분리했습니다. 양쪽 설명에서 판단 근거를 확인할 수 없으면 판정을 보류하고 사유를 반환했습니다.',
        },
        {
          content:
            '여러 Agent가 같은 기능을 제공할 때 차이를 비교할 수 있도록 검색 조건, 기능, Agent를 세 열로 배치했습니다. 각 Agent의 검색 결과에 실제로 포함된 기능에만 연결선을 그렸습니다.',
        },
        {
          content:
            '조직·부서·플랫폼을 동시에 선택하고 조건을 하나씩 해제할 수 있는 대시보드 필터를 구현했습니다.',
        },
        { content: '지도 설계와 검증 사례', href: 'https://chaeeunwang.github.io/developer/#amap' },
      ],
      skillKeywords: ['Python', 'FastAPI', 'pytest', 'React', 'TypeScript', 'SVG'],
    },
    {
      title: 'AIOps · 설비 베어링 온도 예측과 재학습',
      startedAt: '2026-10',
      endedAt: '2026-10',
      where: 'SK AX SKALA · 설비 시계열 모델링 실습',
      descriptions: [
        {
          weight: 'SEMI_BOLD',
          content: '담당 · 시계열 전처리, LSTM 모델 비교, 재학습 전후 성능 검증',
        },
        {
          content:
            '설비 수명에 대한 정답이 없어 정상 운전 시 예상 온도와 실제 온도의 차이를 관찰하도록 문제를 정의했습니다. 직전 20개 시점의 운전 변수 31개로 10분 뒤 베어링 두 곳의 온도를 예측했습니다.',
        },
        {
          content:
            '설비가 바뀌거나 관측 간격이 끊기면 입력 구간을 새로 시작했습니다. 결측값을 채울 중앙값과 정규화 기준은 학습 데이터에서만 계산했습니다.',
        },
        {
          content:
            '정상으로 확인한 운전조건 변화를 학습에 반영하고 LSTM 세 가지를 비교했습니다. 동일한 정상 운전 데이터 15,034건에서 온도 예측 오차(RMSE)가 3.56°C에서 2.86°C로 줄었습니다.',
        },
        { content: '평가와 재학습 과정', href: 'https://chaeeunwang.github.io/developer/#aiops' },
      ],
      skillKeywords: ['Python', 'Keras', 'LSTM'],
    },
    {
      title: 'Quote Distortion Detection · 뉴스 인용 왜곡 탐지',
      startedAt: '2025-08',
      endedAt: '2025-12',
      where: '고려대학교 지능정보 SW아카데미 7기 · 3인 팀',
      descriptions: [
        {
          weight: 'SEMI_BOLD',
          content:
            '담당 · 서비스 기획, 라벨링 기준 작성과 데이터 검수, 의미 비교 로직 구현, API 설계와 React 화면 연동',
        },
        {
          content:
            '팀이 수집한 데이터를 검수하고 과적합 원인을 추적하던 중, 같은 연설문을 인용한 기사들이 학습과 검증에 함께 쓰인 것을 발견했습니다. 같은 원문에서 나온 기사를 한 묶음으로 분할해 중복을 막았습니다.',
        },
        {
          content:
            '잘못 찾은 원문과 실제 왜곡을 구분할 수 있도록 원문 검색과 의미 분류를 분리했습니다. 기사에서 강조한 인용문과 원 발언, 판정 결과를 한 화면에서 비교할 수 있도록 Chrome 확장 프로그램을 API와 연결하고 전체 흐름을 검증했습니다.',
        },
        {
          content:
            '팀 성과 · 검증 데이터 929건에서 Macro F1 0.8667 기록, 아이디어 경진대회와 프로젝트 경진대회에서 각각 장려상 수상',
        },
        {
          content: 'GitHub · 데이터 구성과 모델 평가',
          href: 'https://github.com/chaeeunwang/Quote-Distortion-Detection',
        },
      ],
      skillKeywords: ['React', 'JavaScript', 'Python', 'SBERT', 'MPNet'],
    },
    {
      title: 'DeepShield · 사진 공유 전 적용하는 딥페이크 예방 필터',
      startedAt: '2024-09',
      endedAt: '2024-12',
      where: '모바일 앱 · 3인 팀',
      descriptions: [
        {
          weight: 'SEMI_BOLD',
          content: '담당 · 예방 필터 제안, 얼굴 영역 추출과 적대적 노이즈 적용, 이미지 품질 조정',
        },
        {
          content:
            '사진 전체에 노이즈를 적용하면 배경까지 변하는 문제를 해결하기 위해 얼굴 특징점으로 마스크를 만들고 필터 적용 범위를 얼굴 안쪽으로 제한했습니다.',
        },
        {
          content:
            '필터를 적용한 부분과 원본 사이에 경계가 드러나 마스크 가장자리에서 효과가 점진적으로 줄어들도록 조정하고 블러로 패턴을 완화했습니다.',
        },
        { content: '팀 성과 · App Store 출시, 제2회 고려대 체인지메이커스 포럼 최우수상' },
        {
          content: '뉴스1 · 개발팀 인터뷰',
          href: 'https://www.news1.kr/society/incident-accident/5546773',
        },
      ],
      skillKeywords: ['Python', 'TensorFlow', 'Computer Vision'],
    },
    {
      title: '익명 커뮤니티의 위험 대화 탐지',
      startedAt: '2024-07',
      endedAt: '2024-11',
      where: 'KISIA AI보안 기술개발 교육과정 개인정보반 · 4인 팀',
      descriptions: [
        {
          weight: 'SEMI_BOLD',
          content: '담당 · 기획 PM, 데이터 구축과 모델 실험 참여, 보고서·시연 영상 제작 및 발표',
        },
        {
          content:
            '개인정보를 지울 때 외부 연락을 유도하는 단서도 사라졌습니다. 팀은 연락처를 비식별 표식으로 바꾸고, 표식이 있는 문장을 규칙으로 먼저 분류한 뒤 나머지 문맥을 모델로 판단했습니다.',
        },
        {
          content:
            '수집한 게시글·댓글과 직접 만든 시나리오를 합친 약 1,000건의 데이터로 분류 방식을 비교하고, 모델이 만남 유도와 감정 표현을 혼동하는 사례를 정리해 발표했습니다.',
        },
      ],
      skillKeywords: ['Python', 'KoBERT', 'Selenium', 'BeautifulSoup'],
    },
  ],
};

export default project;
