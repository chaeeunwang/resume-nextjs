import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    '물리학과 정보보호를 전공한 AI 서비스 개발자 왕채은입니다. 팀에서 서비스 기획과 개발을 함께 맡으며, 직접 제안한 기능을 코드로 옮겨 왔습니다.',
    '사진을 공유하기 전에 딥페이크 피해를 예방할 수 있도록 얼굴에만 적용하는 보호 필터를 제안하고 구현했습니다. 공공 서비스 챗봇을 개발할 때는 질문에 정보가 부족하면 필요한 내용을 되묻도록 했습니다.',
    '기능을 설계할 때는 사용자가 어떤 결정을 내려야 하는지부터 살핍니다. 그 결정에 필요한 데이터를 찾고, 모델의 판단 근거를 어떻게 보여 줄지 API와 화면을 함께 설계합니다.',
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
