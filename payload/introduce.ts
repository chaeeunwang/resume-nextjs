import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    `
    물리학과 정보보호를 전공하고, AI 모델의 판단 근거를 사용자가 확인할 수 있는 화면과 서비스를 개발해 왔습니다.
    뉴스 인용 왜곡 탐지 프로젝트에서는 기사와 원 발언을 나란히 비교하는 Chrome 확장 프로그램 화면을 구현했습니다.
    아프로시스 공공사업부에서는 질문에 맞는 모델을 선택하고 대화 문맥을 유지하는 백엔드 개발에 참여했습니다.
    SKALA 최종 프로젝트 A.Map에서는 검색 조건부터 업무 기능, AI Agent까지 이어지는 관계를 지도에 표현했습니다.
    `,
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
