/* ILHA ZERO · login online (Firebase). Preencha UMA vez, entre as aspas, e dê Commit no GitHub.
   Onde achar: console.firebase.google.com > seu projeto > engrenagem ⚙ > Configurações do projeto
   > "Seus apps" > app Web > "Configuração do SDK". Copie os valores para cá. */
window.IZ_FIREBASE={
  apiKey:'',       /* começa com AIza... */
  authDomain:'',   /* SEUPROJETO.firebaseapp.com (se deixar vazio, o jogo deduz pelo projectId) */
  projectId:'',    /* nome do projeto, ex.: ilha-zero-123 */
  appId:''         /* parecido com 1:1234567890:web:abcdef123456 */
};
/* O login do Google agora é feito pelo Firebase, então este campo não precisa ser preenchido. */
window.IZ_GOOGLE_CLIENT_ID='';
