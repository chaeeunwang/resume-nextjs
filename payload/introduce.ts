import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    '물리학과 정보보호를 전공한 AI 서비스 개발자입니다. 아프로시스에서 공공 서비스 챗봇의 백엔드 개발 인턴으로 일했습니다. 사진을 공유하기 전에 적용하는 딥페이크 예방 필터를 제안하고 구현해 팀원들과 함께 앱으로 출시했고, 최근에는 SK AX SKALA에서 여러 AI 에이전트의 기능을 비교할 수 있는 검색 화면과 대시보드를 만들었습니다.',
    '대학에서는 관심사가 비슷한 사람들을 모으고 함께할 일을 기획하는 역할을 자주 맡았습니다. 물리학과 독서토론동아리 회장으로 토론을 진행하고 한 해의 활동을 책자로 엮었습니다. 고려대와 연세대가 함께한 코로나19 모금운동에서는 대표학생단을 꾸리고 병원과 기부금 사용 계획을 협의했습니다.',
    '팀 프로젝트에서 기획과 구현을 함께 맡으면서, 같은 문제도 사람마다 다르게 해석할 수 있다는 점에 관심을 갖게 됐습니다. 가령 뉴스 기사의 인용이 어디까지는 요약이고 어디서부터 왜곡인지에 따라 학습 데이터도, 독자에게 보여줄 결과도 달라집니다. 그래서 팀이 함께 판단할 수 있는 기준을 세우고, 그 기준을 데이터와 코드에 일관되게 반영하는 일을 중요하게 생각합니다.',
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
