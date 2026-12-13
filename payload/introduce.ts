import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    '물리학과 정보보호를 전공한 AI 서비스 개발자 왕채은입니다. 뉴스 인용문을 분석할 때도, AI 에이전트를 비교할 때도 제 고민은 같았습니다. “무엇을 기준으로 같다고 볼까?”',
    '뉴스 인용 왜곡 탐지 모델이 과적합되는 원인을 추적하다 같은 연설문을 인용한 기사들이 학습과 검증에 모두 쓰인 걸 발견했습니다. 그래서 데이터를 나누는 단위를 기사에서 원문으로 바꿨습니다.',
    'A.Map에서는 기능 하나가 겹친다고 두 에이전트의 업무 전체가 같다고 볼 수 없었습니다. 양쪽 설명에 근거가 부족하면 판정을 보류하는 API를 설계하고, 사용자가 공통 기능과 차이를 직접 비교할 수 있는 지도를 구현했습니다.',
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
