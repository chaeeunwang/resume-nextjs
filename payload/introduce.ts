import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    `
    고려대학교에서 물리학과 정보보호 융합전공을 공부하며 복잡한 문제를 구조적으로 분석하고 해결하는 방법을 익혔습니다.
    AI 기반 서비스 프로젝트를 수행하며 문제 정의부터 데이터 설계, 모델 개발, 서비스 구현까지 전 과정을 경험했습니다.
    뉴스 인용 왜곡 탐지 시스템, 딥페이크 방지 애플리케이션, 위험 대화 탐지 모델 등 다양한 프로젝트를 기획하고 개발했습니다.
    FastAPI와 Redis 기반 시스템을 구현하며 AI 모델을 실제 서비스 환경에서 동작하는 구조로 연결하는 경험을 쌓았습니다.
    기술 구현을 넘어 문제를 구조적으로 정의하고 데이터와 실험을 통해 해결 전략을 설계하는 과정에 큰 흥미를 가지고 있습니다.
    앞으로는 기술과 서비스를 연결하여 실제 문제 해결로 이어지는 시스템을 설계하는 IT 기획자이자 개발자로 성장하고자 합니다.
    `,
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
