import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

import { faBell } from '@fortawesome/free-regular-svg-icons';
import { IProfile } from '../component/profile/IProfile';
import image from '../asset/myprofile.jpg';

const profile: IProfile.Payload = {
  disable: false,

  // image: 'https://resume.yowu.dev/static/image/profile_2019.png',
  image,
  name: {
    title: '왕채은',
    small: '(Chae Eun Wang)',
  },
  contact: [
    {
      title: 'imchaen@gmail.com',
      // link: 'mailto:imchaen@gmail.com',
      icon: faEnvelope,
    },
    {
      title: '010-4555-1206',
      icon: faPhone,
      // badge: true,
    },
    {
      link: 'https://github.com/chaeeunwang/',
      icon: faGithub,
    },
    // {
    //   link: 'https://www.facebook.com/groups/ubuntu.ko',
    //   icon: faFacebook,
    // },
  ],
  notice: {
    title:
      "The content below is all fictitious and is just a sample from 'https://github.com/uyu423/resume-nextjs'.",
    icon: faBell,
  },
};

export default profile;
