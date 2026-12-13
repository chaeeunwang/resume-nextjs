import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    '물리학과 정보보호를 전공한 AI 서비스 개발자입니다. 기획과 개발을 함께 맡을 때 중요하게 생각하는 것은 AI가 판단할 범위와 사용자가 직접 확인할 정보입니다.',
    '공공 서비스 챗봇을 개발할 때는 답변에 필요한 정보가 부족하면 챗봇이 먼저 되묻도록 질문 처리 로직을 구현했습니다. 뉴스 인용 왜곡 탐지 프로젝트에서는 데이터 분류 기준을 작성하고 인용문과 원문의 의미를 비교하는 코드를 짰습니다. 독자도 판단 근거를 살펴볼 수 있도록 브라우저 확장 프로그램에 API를 연동해 기사의 인용문과 원래 발언을 나란히 보여줬습니다.',
    '사진을 공유하기 전에 적용하는 딥페이크 예방 필터를 제안하고 구현하기도 했습니다. 처음에는 필터를 씌우면 배경까지 달라졌습니다. 얼굴 특징점을 따라 필터를 적용할 영역을 정하고, 가장자리로 갈수록 효과를 줄여 원본과 자연스럽게 이어지도록 했습니다. 이 필터를 담은 앱을 팀원들과 함께 App Store에 출시했습니다.',
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
