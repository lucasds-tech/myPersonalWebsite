import p1_1 from '../assets/1/1.png';
import p1_2 from '../assets/1/2.png';
import p1_3 from '../assets/1/3.png';
import p1_4 from '../assets/1/4.png';
import p1_5 from '../assets/1/5.png';
import p1_6 from '../assets/1/6.png';

import p2_1 from '../assets/2/1.png';
import p2_2 from '../assets/2/2.png';
import p2_3 from '../assets/2/3.png';
import p2_4 from '../assets/2/4.png';
import p2_5 from '../assets/2/5.png';
import p2_6 from '../assets/2/6.png';
import p2_7 from '../assets/2/7.png';

import p3_1 from '../assets/3/1.png';
import p3_2 from '../assets/3/2.png';
import p3_3 from '../assets/3/3.png';

import p4_1 from '../assets/4/1.png';
import p4_2 from '../assets/4/2.png';
import p4_3 from '../assets/4/3.png';
import p4_4 from '../assets/4/4.png';

import p5_1 from '../assets/5/1.png';


export const projects = [
  {
    id: 1,
    title: 'PARMA RISTORANTE',
    description: 'Sistema de reservas para restaurante, permitindo gestão de clientes e horários, com foco em organização operacional e controle de atendimentos.',
    tags: ['C#', 'ASP.NET', 'REACT', 'VITE TYPESCRIPT'],
    demo: 'https://fd-parma-ristorante-frontend.vercel.app',
    github: 'https://github.com/nemo256/DashRecours',
    images: [
      p1_1,
      p1_2,
      p1_3,
      p1_4,
      p1_5,
      p1_6
    ],
  },
  {
    id: 2,
    title: 'SAFEENTRY SYSTEM',
    description: 'Sistema desenvolvido para controle de acesso, cadastro de moradores e gerenciamento de visitantes em condomínios residenciais.',
    tags: ['JAVA', 'SPRING BOOT', 'SRING DATA JPA', 'REACT', 'NEXT.JS', 'TAILWIND CSS', 'POSTGRESQL'],
    github: 'https://github.com/lucasds-tech/safeentry-system',
    images: [
      p2_1,
      p2_2,
      p2_3,
      p2_4,
      p2_5,
      p2_6,
      p2_7
    ],
  },
  {
    id: 3,
    title: 'WORKSHOP',
    description: 'API REST desenvolvida com Spring Boot, utilizando JPA/Hibernate e banco H2, com implementação de CRUD, modelagem de domínio e tratamento global de exceções.',
    tags: ['JAVA', 'SPRING BOOT', 'H2', 'POSTGRESQL', 'JPA/HIBERNATE'],
    github: 'https://github.com/lucasds-tech/workshop-springboot3-jpa',
    images: [
      p3_1,
      p3_2,
      p3_3
    ],
  },
  {
    id: 4,
    title: 'WORKSHOP',
    description: 'Projeto focado na aplicação prática de banco de dados NoSQL com MongoDB, explorando CRUD, consultas com Spring Data, uso de DTOs e modelagem de dados com documentos aninhados e referências.',
    tags: ['JAVA', 'SPRING BOOT', 'MONGODB'],
    github: 'https://github.com/lucasds-tech/workshop-mongodb',
    images: [
      p4_1,
      p4_2,
      p4_3,
      p4_4
    ],
  },
  {
    id: 5,
    title: 'IN PROGRESS',
    description: '',
    tags: ['JAVA'],
    demo: '',
    github: '',
    images: [
      p5_1
    ],
  },
];
