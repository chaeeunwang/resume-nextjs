import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    'AI 서비스의 백엔드와 데이터 처리 흐름을 개발하는 왕채은입니다. 아프로시스에서는 질문에 정보가 부족할 때 챗봇이 되묻도록 구현했고, A.Map에서는 두 Agent의 업무가 중복된다는 근거를 원문에서 확인하는 API를 개발했습니다.',
    '물리학과 정보보호를 전공했습니다. 뉴스 인용 왜곡 탐지에서는 같은 연설문이 학습과 검증에 함께 쓰이는 문제를 찾아 분할 기준을 바꿨고, 설비 온도 예측에서는 시간 순서와 설비별 경계를 지켜 재학습 효과를 비교했습니다.',
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
