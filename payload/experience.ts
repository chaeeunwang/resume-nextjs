import { IExperience } from '../component/experience/IExperience';

const experience: IExperience.Payload = {
  disable: false,
  disableTotalPeriod: false,
  list: [
    {
      title: '아프로시스 백엔드 개발 보조(인턴)',
      positions: [
        {
          title: '공공사업부 인턴',
          startedAt: '2025-02',
          endedAt: '2025-05',
          descriptions: [
            'sLLM 기반 질문 분류 및 모델 라우팅 로직 설계·구현',
            'Redis 기반 세션 문맥 유지 기능 개발',
            'KoELECTRA NER 및 정규식 기반 개인정보 마스킹 모듈 구현',
            'FastAPI 기반 백엔드 기능 개발 및 API 구조 개선',
          ],
          skillKeywords: ['Python', 'FastAPI', 'Redis', 'Git', 'NLP', 'Langchain'],
        },
      ],
    },
  ],
};

export default experience;
