import { ISkill } from '../component/skill/ISkill';

const skill: ISkill.Payload = {
  disable: false,
  skills: [
    {
      category: 'Backend',
      items: ['Python', 'FastAPI', 'Redis', 'LangChain', 'Java', 'Spring'].map((title) => ({
        title,
      })),
    },
    {
      category: 'AI & Data',
      items: ['TensorFlow', 'Keras', 'LSTM', 'KoBERT', 'SBERT', 'MPNet'].map((title) => ({
        title,
      })),
    },
    {
      category: 'Frontend',
      items: ['React', 'TypeScript', 'JavaScript'].map((title) => ({ title })),
    },
    { category: 'Database', items: ['MySQL', 'MongoDB', 'Oracle'].map((title) => ({ title })) },
  ],
};

export default skill;
