import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    '물리학과 정보보호를 전공한 AI 서비스 개발자입니다. 아프로시스에서 백엔드 개발 인턴으로 일하며 공공 서비스 챗봇을 개발했습니다. 직접 제안하고 구현한 딥페이크 예방 필터는 팀원들과 함께 앱으로 출시했습니다. 최근에는 SK AX SKALA에서 여러 AI 에이전트의 기능을 비교할 수 있는 검색 화면과 대시보드를 만들었습니다.',
    '관심사가 비슷한 사람들을 모아 함께할 일을 기획하고 이끄는 역할을 자주 맡아 왔습니다. 물리학과 독서토론동아리 회장으로 토론을 진행하고 한 해의 활동을 책자로 엮었습니다. 고려대와 연세대가 함께한 코로나19 모금운동에서는 대표학생단을 꾸리고 병원과 기부금 사용 계획을 협의했습니다.',
    '사람마다 해석이 달라지는 문제를 다룰 때는 팀이 함께 쓸 판단 기준을 세우는 일을 중요하게 생각합니다. 예를 들어 같은 발언을 짧게 옮겨도 누군가는 요약으로, 누군가는 왜곡으로 볼 수 있습니다. 뉴스 인용 왜곡 탐지 서비스의 기획과 개발을 맡아 기사 분류 기준을 문서로 정리하고, 인용문과 원문의 의미를 비교하는 로직을 구현했습니다.',
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
