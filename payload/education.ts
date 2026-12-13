import { IEducation } from '../component/education/IEducation';

const education: IEducation.Payload = {
  disable: false,

  list: [
    {
      title: 'SK AX SKALA AI·백엔드 과정 수료',
      subTitle: '최종 팀 프로젝트 A.Map · AI Agent 탐색 및 비교 화면 개발',
      startedAt: '2026-07',
      endedAt: '2026-12',
    },
    {
      title: '고려대학교 지능정보 SW 아카데미 7기',
      subTitle: '',
      startedAt: '2025-08',
      endedAt: '2025-12',
    },
    {
      title: '2024 AI보안 기술개발 교육과정 개인정보과정',
      subTitle: '과학기술정보통신부 주최, 한국정보보호산업협회 주관',
      startedAt: '2024-07',
      endedAt: '2024-11',
    },
    {
      title: '고려대학교',
      subTitle: '물리학과 & 정보보호 융합전공 학사 졸업(3.03/4.5)',
      startedAt: '2019-03',
      endedAt: '2025-08',
    },
  ],
};

export default education;
