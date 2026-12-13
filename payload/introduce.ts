import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    '물리학과 정보보호를 전공한 AI 서비스 개발자 왕채은입니다. 모델이 내린 판단을 사용자가 직접 확인할 수 있는 서비스를 만듭니다.',
    '“기사에 인용된 말이 원래도 그런 뜻이었을까?” 이 질문에서 출발해, 기사를 읽는 자리에서 인용문과 원 발언을 나란히 볼 수 있는 크롬 확장 프로그램을 만들었습니다. 팀에서 데이터 검수와 의미 비교 로직을 맡았고, 원문 검색부터 결과 화면까지 연결했습니다.',
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
