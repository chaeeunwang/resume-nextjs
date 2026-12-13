import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    '물리학과 정보보호를 전공한 AI 서비스 개발자입니다. 팀에서 기획과 개발을 함께 맡아, 서비스에 필요한 데이터를 정의하고 핵심 로직부터 사용자 화면까지 구현해 왔습니다.',
    '직접 제안하고 구현한 딥페이크 예방 필터는 팀과 함께 앱으로 출시했습니다. 공공 서비스 챗봇의 백엔드를 개발했고, 최근에는 여러 AI 에이전트의 공통점과 차이를 한눈에 비교할 수 있는 지도를 만들었습니다.',
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
