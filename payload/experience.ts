import { IExperience } from '../component/experience/IExperience';

const experience: IExperience.Payload = {
  disable: false,
  disableTotalPeriod: false,
  list: [
    {
      title: '아프로시스 · 공공사업부',
      positions: [
        {
          title: 'AI 챗봇 백엔드 개발 인턴',
          startedAt: '2025-02',
          endedAt: '2025-05',
          descriptions: [
            '질문 분류 점수와 입력 정보의 충분성을 기준으로 답변 모델을 선택하거나, 필요한 정보를 되묻도록 FastAPI 요청 처리 로직을 구현했습니다.',
            '같은 사용자가 여러 대화를 열어도 문맥이 섞이지 않도록 사용자 ID와 세션 ID를 조합해 Redis 키를 구성하고 대화 만료·초기화 조건을 적용했습니다.',
            '이름처럼 문맥이 필요한 정보는 KoELECTRA 개체명 인식으로, 형식이 정해진 개인정보는 YAML에 정의한 정규식으로 찾아 마스킹했습니다.',
          ],
          skillKeywords: ['Python', 'FastAPI', 'Redis', 'Git', 'NLP', 'LangChain'],
        },
      ],
    },
  ],
};

export default experience;
