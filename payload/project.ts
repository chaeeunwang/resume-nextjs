import { IProject } from '../component/project/IProject';

const project: IProject.Payload = {
  disable: false,
  list: [
    {
      title: 'Quote Distortion Detection: BERT 기반 인용 왜곡 탐지 시스템',
      startedAt: '2025-08',
      endedAt: '2025-12',
      where: '고려대학교 지능정보SW아카데미 7기',
      descriptions: [
        {
          content:
            '뉴스 기사 직접인용문과 실제 발언 간 의미 왜곡을 탐지하는 AI 기반 Chrome Extension 서비스 기획 및 개발 주도',
        },
        {
          content:
            'NLP 파이프라인(인용문 추출–원문 탐색–문장 정렬–왜곡 판단)과 모델 학습을 포함한 End-to-End 시스템 설계 및 구현',
          descriptions: [
            {
              content:
                '정규식 인용문 추출, ko -> en 번역, Google Search 기반 원문 수집, SBERT 유사도 기반 문장 정렬 파이프라인 구축',
            },
            {
              content:
                '데이터셋 구축 및 GPT 기반 데이터 증강 후 모델 테스트를 거쳐 선정된 MPNet 기반 분류 모델 파인튜닝으로 F1-score 0.86 달성',
            },
          ],
        },
        {
          content: '성과',
          descriptions: [
            {
              content: '한국경제신문 지능정보 SW 아이디어 경진대회 장려상 수상',
            },
            {
              content: '고려대학교 지능정보 SW 아카데미 구현대회 장려상 수상',
            },
          ],
        },
      ],
      skillKeywords: ['JavaScript', 'Python', 'ReactJS', 'Git', 'Notion', 'Figma', 'PowerPoint'],
    },
    {
      title: '딥페이크 방지 필터 어플리케이션: DeepShield',
      startedAt: '2024-09',
      endedAt: '2024-12',
      where: '고려대학교 체인지메이커스 포럼',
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
          content: '성과: 앱스토어 정식 출시 및 고려대학교 체인지메이커스 포럼 최우수상 수상',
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
