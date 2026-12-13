import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    '안녕하세요. 물리학과 정보보호를 전공한 AI 서비스 개발자 왕채은입니다. 저는 사용자에게 주의를 당부하기 전에 개발자가 먼저 할 수 있는 일을 찾습니다.',
    '딥페이크 피해를 줄이기 위해 제가 주목한 순간은 사진을 올리기 직전이었습니다. 사진을 공유하기 전에 쓸 수 있는 보호 필터를 팀에 제안했습니다. 배경은 그대로 두고 얼굴에만 필터를 적용한 뒤, 경계가 눈에 띄지 않도록 다듬었습니다. 저희 팀은 이 기능을 담은 앱을 출시했고, 제2회 고려대 체인지메이커스 포럼에서 최우수상을 받았습니다.',
    '아프로시스에서 공공 서비스 챗봇을 개발할 때도 같은 고민을 했습니다. 사용자가 질문에 무심코 적어 넣은 개인정보를 가리기 위해, 형식이 일정한 정보는 정규식으로, 이름처럼 문맥이 중요한 정보는 언어 모델로 찾도록 구현했습니다.',
    '제가 만들고 싶은 건 누구나 보안에 대한 전문 지식 없이도 안심하고 쓸 수 있는 AI 서비스입니다.',
  ],
  sign: 'Chaeeun Wang',
  // sign: packageJson.author.name,
  // latestUpdated: '2019-07-24',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
