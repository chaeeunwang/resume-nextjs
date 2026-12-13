import favicon from '../asset/favicon.ico';
import previewImage from '../asset/preview.jpg';
import { IGlobal } from '../component/common/IGlobal';

const title = 'RESUME by Chaeeun Wang';
const description =
  '왕채은 | AI 서비스 백엔드 개발, 설비 시계열 모델링, 자연어 처리 프로젝트와 기여 내역';

export const _global: IGlobal.Payload = {
  favicon,
  headTitle: title,
  seo: {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: previewImage,
          width: 800,
          height: 600,
          alt: 'OpenGraph Image Sample.png',
        },
      ],
      type: 'profile',
      profile: {
        firstName: 'Chaeeun',
        lastName: 'Wang',
        username: 'chaeeunwang',
        gender: 'female',
      },
    },
  },
};
