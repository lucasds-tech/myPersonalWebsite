/* linha do tempo dinâmica com precisão de pixel */
import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import './ExperienceSection.css';

const ITEMS = [
  { type: 'work', period: '2025 — NOW',  role: 'Backend Developer Intern',  org: 'F1RST Digital Services · Santander',
    desc: `Atuação no desenvolvimento e manutenção de APIs REST utilizando Java e Spring Boot, participando da implementação 
    de novas funcionalidades, evolução de sistemas e definição de fluxos de processamento. Experiência com testes unitários, 
    de integração, funcionais, não funcionais, regressão e validações de APIs, utilizando ferramentas como JUnit, Mockito e 
    Postman. Atuação na análise de logs e evidências em ambientes Kubernetes (EKS), contribuindo para a identificação de falhas 
    e validação dos fluxos de negócio. Participação em atividades de automação de testes e melhoria contínua da qualidade do 
    software, seguindo boas práticas de engenharia e princípios de código limpo. Participação ativa nas cerimônias ágeis (Scrum), incluindo daily, 
    refinement, planning e review.`},
    
  { type: 'work', period: '2022 — 2025', role: 'Army Corporal',             org: '22° BLOG AMV · Exército Brasileiro',
    desc: `Atuação no suporte de TI da unidade, realizando manutenção preventiva e corretiva de equipamentos, instalação e 
    configuração de softwares, além do atendimento e suporte técnico. Experiência com administração básica de redes, 
    diagnóstico e resolução de incidentes, gestão de ativos de tecnologia e suporte à infraestrutura, contribuindo para a 
    disponibilidade, segurança e continuidade dos serviços de TI.` },

  { type: 'work', period: '2019 — 2022', role: 'Army Soldier',              org: '22° BLOG AMV · Exército Brasileiro',
    desc: `Responsável pelo controle, organização e gestão de materiais da unidade, realizando conferência, armazenamento e 
    registro de movimentações logísticas. Atuação no apoio a operações internas e externas, montagem de bases operacionais e 
    suporte direto à gestão de recursos.` },

  { type: 'work', period: '2018',        role: 'Army Recruit',              org: '22° BLOG AMV · Exército Brasileiro',
    desc: `Atuação na gestão e controle da frota da unidade, realizando o registro de movimentações, acompanhamento de 
    disponibilidade dos veículos e apoio às atividades de manutenção preventiva. Responsável pela organização da garagem, 
    conferência de documentação e suporte às inspeções operacionais.` },

  { type: 'work', period: '2017',        role: 'Waiter',              org: 'Esporte Clube Pinheiros · CCR',
    desc: `Atuação como garçom no Esporte Clube Pinheiros, realizando atendimento aos associados e convidados, organização 
    das mesas e suporte à equipe durante o serviço. Experiência que contribuiu para o desenvolvimento da comunicação, 
    responsabilidade, agilidade e trabalho em equipe.
` },

  { type: 'edu',  period: '2024 — 2026', role: "Technologist in Systems Analysis and Development", org: 'University Nove de Julho',
    desc: `Formação em ADS com foco no desenvolvimento Full Stack. Capacitação em análise, projeto, 
    implementação, testes, implantação e manutenção de sistemas, além de conhecimentos em engenharia de software, bancos de dados, 
    arquitetura de aplicações, metodologias ágeis e desenvolvimento de soluções tecnológicas para diferentes contextos de negócio.` },
];

const BADGE_LABEL = { work: 'WORK', cert: 'CERTIFICATION', edu: 'EDUCATION' };

function TimelineItem({ entry }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-5% 0px -5% 0px' });

  return (
    <motion.div ref={ref} className={`tl__item tl__item--${entry.type}`}
      initial={{ opacity: 0, x: -52 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -52 }}
      transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}>

      {/* O ponto fica basiamente DENTRO da linha de itens, na coluna de pontos.
          Ele está centralizado verticalmente na parte superior do cartão (parte superior da linha de crachás).
          A linha de trilhos é um elemento separado com posicionamento absoluto que
          passa por trás de todos os itens, suaposição à esquerda é calculada para
          atingir exatamente o centro de .tl__dot-col. */}
      <div className="tl__dot-col">
        <motion.div className={`tl__dot tl__dot--${entry.type}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.1 }} />
      </div>

      <div className="tl__card">
        <div className="tl__card-meta">
          <span className={`tl__badge tl__badge--${entry.type}`}>{BADGE_LABEL[entry.type]}</span>
          <span className="tl__period">{entry.period}</span>
        </div>
        <h3 className="tl__role">{entry.role}</h3>
        <span className="tl__org">{entry.org}</span>
        <p className="tl__desc">{entry.desc}</p>
      </div>
    </motion.div>
  );
}

/* A linha ativa esta posicionada de forma absoluta sobre todo o elemento .tl__body,
   passando exatamente pela linha central do .tl__dot-col.
   A variável CSS --dot-col-w controla todaa largura da coluna e é usada
   aqui para manter o JS e o CSS sincronizados: linha esquerda = dotColW / 2. */
function LiveLine({ bodyRef }) {
  const { scrollYProgress } = useScroll({
    target: bodyRef,
    offset: ['start 80%', 'end 20%'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });

  return (
    <>
      <div className="tl__rail" />
      <motion.div
        className="tl__live-line"
        style={{
          scaleY: smoothProgress,
          originY: 0,
          transformOrigin: 'top',
        }}
      />
    </>
  );
}

export default function ExperienceSection() {
  const bodyRef      = useRef(null);
  const headerRef    = useRef(null);
  const headerInView = useInView(headerRef, { once: false, margin: '-80px' });

  return (
    <div className="tl-section">
      <motion.div ref={headerRef} className="tl__header"
        initial={{ opacity: 0, y: 28, scale: 0.9 }}
        animate={headerInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.9 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
        <h2 className="tl__heading">
          CAREER &amp;<br />
          <span className="tl__heading-accent">EDUCATION</span>
        </h2>
      </motion.div>

      <div className="tl__body" ref={bodyRef}>
        <LiveLine bodyRef={bodyRef} />
        {ITEMS.map((entry, i) => <TimelineItem key={i} entry={entry} />)}
      </div>
    </div>
  );
}