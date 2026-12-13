import { IProject } from '../component/project/IProject';

const project: IProject.Payload = {
  disable: false,
  list: [
    {
      title: 'A.Map · AI Agent 탐색과 비교',
      startedAt: '2026-11',
      endedAt: '2026-12',
      where: 'SK AX SKALA 최종 팀 프로젝트 · 프론트엔드',
      descriptions: [
        {
          content:
            '채팅 검색 결과를 조건·기능·Agent 세 열로 연결해 기능별 후보를 비교하는 지도 구현',
        },
        { content: '조직·부서·플랫폼 다중 선택과 개별 해제를 지원하는 대시보드 필터 개발' },
        {
          content:
            'CSV 다건 등록 시 저장 전 행별 검토 화면 개선, 모바일 탐색과 하단 버튼 배치 조정',
        },
      ],
      skillKeywords: ['React', 'TypeScript'],
    },
    {
      title: '판교캠 오늘의 메뉴 · macOS 위젯',
      startedAt: '2026-10',
      endedAt: '2026-10',
      where: '개인 프로젝트',
      descriptions: [
        { content: '공개 식단 API를 연동해 위젯에서 날짜별 중식과 석식을 바로 확인하도록 구현' },
        { content: '네트워크 오류 시 마지막으로 받은 메뉴를 유지하고 1분 뒤 재요청하도록 설계' },
      ],
      skillKeywords: ['Swift', 'WidgetKit'],
    },
    {
      title: 'Quote Distortion Detection · 뉴스 인용 왜곡 탐지',
      startedAt: '2025-08',
      endedAt: '2025-12',
      where: '고려대학교 지능정보 SW 아카데미 7기 · 3인 팀',
      descriptions: [
        {
          content: '인용문 추출부터 원문 검색, SBERT 문장 정렬, MPNet 왜곡 분류까지 처리 흐름 설계',
        },
        {
          content:
            '기사의 인용문과 원 발언을 한 화면에서 비교하는 React 기반 Chrome 확장 프로그램 화면 구현',
        },
        { content: '같은 원문이 학습·검증 양쪽에 섞이는 문제를 찾아 원문 기준으로 분할 방식 수정' },
        { content: '팀 평가 결과 · 전체 4,646건 중 검증 929건, Macro F1 0.8667' },
        { content: '팀 수상 · 아이디어와 구현 부문 장려상 2회' },
      ],
      skillKeywords: ['React', 'JavaScript', 'Python', 'SBERT', 'MPNet', 'Figma'],
    },
    {
      title: '딥페이크 방지 필터 어플리케이션: DeepShield',
      startedAt: '2024-09',
      endedAt: '2024-12',
      where: '제2회 고려대 체인지메이커스 포럼',
      descriptions: [
        {
          content:
            '딥페이크 얼굴 합성 피해를 사전에 방지하기 위한 Adversarial Noise 기반 얼굴 보호 필터 기술 설계 및 구현',
        },
        {
          content: '얼굴 영역 탐지 및 노이즈 적용을 중심으로 딥페이크 대응 이미지 처리 로직 개발',
          descriptions: [
            {
              content:
                '랜드마크 기반 얼굴 영역 탐지 후 Adversarial 노이즈를 선택적으로 적용하는 필터 알고리즘 구현',
            },
            {
              content:
                'Feathering·Blur 기반 품질 보정으로 시각적 이질감 최소화 및 자연스러운 결과 유지',
            },
          ],
        },
        {
          content: '성과: 앱스토어 정식 출시 및 제2회 고려대 체인지메이커스 포럼 최우수상 수상',
        },
      ],
      skillKeywords: ['Python', 'Tensorflow'],
    },
    {
      title: 'KoBERT 기반 디시인사이드 우울증갤러리 성범죄 발생 가능 게시물과 댓글 탐지 모델',
      startedAt: '2024-07',
      endedAt: '2024-11',
      where: '2024 AI보안 기술개발 교육과정 개인정보반',
      descriptions: [
        {
          content:
            '익명 커뮤니티 게시글·댓글을 대상으로 성범죄로 이어질 수 있는 위험 대화를 사전에 탐지하는 NLP 모델 기획 및 개발',
        },
        {
          content: '데이터 수집–모델 실험–성능 비교 검증까지 위험 대화 탐지 모델 개발 전반 수행',
          descriptions: [
            {
              content:
                'Selenium·BeautifulSoup 기반 게시글·댓글 크롤링 및 정규식 기반 개인정보 마스킹 후 약 1,000건 데이터셋 구축',
            },
            {
              content:
                'BERT 파인튜닝, BERT 임베딩 + RandomForest/SVM 결합 등 모델 구조 비교 실험을 통해 최대 정확도 0.91 달성',
            },
          ],
        },
      ],
      skillKeywords: [
        'Python',
        'Tensorflow',
        'NLP',
        'Selenium',
        'BeautifulSoup',
        'Git',
        'Notion',
        'PowerPoint',
      ],
    },
  ],
};

export default project;
