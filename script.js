const menuToggle=document.querySelector('.menu-toggle');
const menu=document.querySelector('.menu');
if(menuToggle&&menu){
  menuToggle.addEventListener('click',
  ()=>{
    const isOpen=menu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded',
    String(isOpen));
    menuToggle.setAttribute('aria-label',
    isOpen?'Fechar menu':'Abrir menu');
  }
  );
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',
  ()=>{
    menu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded',
    'false');
    menuToggle.setAttribute('aria-label',
    'Abrir menu')
  }
  ));
}
const translations={
  en:{
    navAbout:'About',
    navProjects:'Projects',
    navSkills:'Skills',
    navEducation:'Education',
    navContact:'Contact',
    navHobbies:'Hobbies',
    cv:'CV',
    downloadCv:'Download CV',
    skill1:'Software Testing',
    skill2:'Testing Techniques and Analysis',
    skill3:'APIs and Databases',
    skill4:'Development and Technologies',
    skillItems:[['Manual Testing',
    'Functional Testing',
    'Regression Testing',
    'Exploratory Testing',
    'End-to-End Testing (E2E)',
    'Web Application Testing',
    'API Testing'],
    ['Test case design and creation',
    'Equivalence Partitioning',
    'Boundary Value Analysis',
    'Decision Tables',
    'Scenario-based Testing',
    'Requirements Analysis and Validation',
    'Defect Identification and Reporting',
    'Risk Analysis'],
    ['Postman',
    'REST API Testing',
    'HTTP Response Validation',
    'Data Validation',
    'SQL',
    'SQL Queries'],
    ['HTML',
    'CSS',
    'JavaScript',
    'Programming Logic',
    'Git / Code Version Control']],
    skillsTitle:'Skills',
    projectsTitle:'My Projects',
    educationTitle:'Education',
    academicTitle:'Academic Education',
    extraTitle:'Additional Training',
    languagesTitle:'Languages',
    basicLevel:'Basic', intermediateLevel:'Intermediate', fluentLevel:'Fluent',
    portuguese:'Portuguese', english:'English', french:'French',
    hobbiesTitle:'Hobbies',
    contactTitle:'Contact',
    contactSub:'Contact me directly through the options below 👇🏾',
    aboutTitle:'What if software testing went far beyond finding defects?',
    aboutP1:'I believe quality begins with curiosity, questioning and the desire to understand how and why a system behaves in a certain way. This is the mindset I bring to every QA challenge: investigating, analysing, exploring scenarios and looking at software from the perspective of its users.',
    aboutP2:'This portfolio brings together my learning, practice and progress in Software Quality, with the purpose of contributing to safer, intuitive products that users can trust.',
    projectIntro:'My projects',
    hobbyP1:'I enjoy listening to music, watching films, series and documentaries, reading, travelling and creating things. But my favourite hobby is, without a doubt, roller skating. It gives me an incredible feeling of freedom while keeping my feet firmly on the ground.',
    hobbyP2:'I love animals, and I learned that from my parents! My mother could never see an animal in trouble without helping. That is how rescuing and rehoming began.',
    hobbyP3:'This photo, from the mid-90s, represents two of my greatest passions: roller skates and animals. Now QA is another one!👩🏾‍💻'
  }
  ,
  pt:{
    navAbout:'Sobre Mim',
    downloadCv:'Descarregar CV',
    navProjects:'Projectos',
    navSkills:'Habilidades',
    navEducation:'Educação',
    navContact:'Contactos',
    navHobbies:'Hobbies',
    cv:'CV',
    downloadCv:'Descarregar CV',
    skill1:'Testes de Software',
    skill2:'Técnicas e Análise de Testes',
    skill3:'APIs e Bases de Dados',
    skill4:'Desenvolvimento e Tecnologias',
    skillItems:[['Testes Manuais',
    'Testes Funcionais',
    'Testes de Regressão',
    'Testes Exploratórios',
    'Testes End-to-End (E2E)',
    'Testes em Aplicações Web',
    'Testes de API'],
    ['Desenho e elaboração de casos de teste',
    'Partição de Equivalência',
    'Análise de Valor Limite',
    'Tabelas de Decisão',
    'Testes baseados em cenários',
    'Análise e validação de requisitos',
    'Identificação e reporte de defeitos (Bug Reporting)',
    'Análise de riscos'],
    ['Postman',
    'Testes de API REST',
    'Validação de respostas HTTP',
    'Validação de dados',
    'SQL',
    'Consultas SQL'],
    ['HTML',
    'CSS',
    'JavaScript',
    'Lógica de Programação',
    'Git / Versionamento de Código']],
    skillsTitle:'Habilidades',
    projectsTitle:'Meus Projectos',
    educationTitle:'Educação',
    academicTitle:'Formação Académica',
    extraTitle:'Formação Complementar',
    languagesTitle:'Idiomas',
    basicLevel:'Básico', intermediateLevel:'Intermed.', fluentLevel:'Fluente',
    portuguese:'Português', english:'Inglês', french:'Francês',
    hobbiesTitle:'Hobbies',
    contactTitle:'Contactos',
    contactSub:'Fale comigo diretamente pelas opções abaixo 👇🏾',
    aboutTitle:'E se testar software fosse muito além de encontrar defeitos?',
    aboutP1:'Acredito que a qualidade começa com curiosidade, questionamento e com a vontade de compreender como e por que um sistema se comporta de determinada maneira. É essa mentalidade que levo para cada desafio de QA: investigar, analisar, explorar cenários e olhar para o software também pela perspectiva de quem o utiliza.',
    aboutP2:'Este portfólio reúne a minha aprendizagem, prática e evolução na área de Qualidade de Software, com o propósito de contribuir para produtos mais seguros, intuitivos e nos quais os utilizadores possam confiar.',
    projectIntro:'Meus Projectos',
    hobbyP1:'Eu gosto muito de ouvir música, assistir a filmes, séries e documentários, ler, viajar, criar coisas, mas, sem dúvida, meu hobby favorito é andar de patins. Para mim, é uma daquelas coisas que proporciona uma sensação incrível de liberdade, mas com os pés bem firmes no chão.',
    hobbyP2:'Eu amo animais e aprendi com os meus pais! Minha mãe não podia ver um animal em apuros que ela ajudava. Foi assim que começou a resgatar e doar.',
    hobbyP3:'Esta foto, de meados dos anos 90, representa duas das minhas maiores paixões: patins e animais. Agora há também a QA!👩🏾‍💻'
  }
}
;
const mapSelectors={
  'skillsTitle':'#habilidades > h2',
  'projectsTitle':'#projectos > h2',
  'educationTitle':'#educacao',
  
  'hobbiesTitle':'#hobbies h2',
  'contactTitle':'#contactos h2',
  'contactSub':'#contactos h3',
  'aboutTitle':'#sobre-mim .qa',
  'aboutP1':'#sobre-mim article div p:first-child',
  'aboutP2':'#sobre-mim article div p:nth-child(2)',
  'projectIntro':'#projectos > p',
  'hobbyP1':'#hobbies article p:first-of-type',
  'hobbyP2':'#hobbies article p:nth-of-type(2)',
  'hobbyP3':'#hobbies article p:nth-of-type(3)'
}
;
let currentLanguage='pt';
const langBtn=document.getElementById('language-toggle');
function switchLanguage(){
  currentLanguage=currentLanguage==='pt'?'en':'pt';
  const t=translations[currentLanguage];
  document.documentElement.lang=currentLanguage;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key=el.dataset.i18n;
    if(t[key])el.textContent=t[key]
  }
  );
  Object.entries(mapSelectors).forEach(([key,
  selector])=>{
    const el=document.querySelector(selector);
    if(el&&t[key])el.textContent=t[key]
  }
  );
  document.querySelectorAll('.skill-card ul').forEach((ul,
  i)=>{
    const items=t.skillItems[i];
    if(items)ul.querySelectorAll('li').forEach((li,
    j)=>{
      if(items[j])li.textContent=items[j]
    }
    )
  }
  );
  if(langBtn){
    langBtn.textContent=currentLanguage==='pt'?'EN':'PT';
    langBtn.setAttribute('aria-label',currentLanguage==='pt'?'Switch language to English':'Mudar idioma para português');
    langBtn.setAttribute('title',currentLanguage==='pt'?'Switch language to English':'Mudar idioma para português');
  }

  const cvLink=document.getElementById('contact-cv-link');
  if(cvLink){
    const isEnglish=currentLanguage==='en';
    cvLink.href=isEnglish?'assets/TaisDias-CV-EN.pdf':'assets/TaisDias-CV-PT.pdf';
    cvLink.download=isEnglish?'TaisDias_CV_EN':'TaisDias_CV_PT';
    cvLink.textContent='CV';
    cvLink.setAttribute('aria-label',isEnglish?'Download CV in English':'Descarregar currículo em português');
  }
}
if(langBtn)langBtn.addEventListener('click',
switchLanguage);
