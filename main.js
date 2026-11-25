const CHAVE_INSCRITOS = 'escola-carioca-inscritos-v1';

function lerInscritos() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE_INSCRITOS) || '[]');
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

const app = Vue.createApp({
  data() {
    return {
      menuAberto: false,
      form: { nome: '', turma: '' },
      inscritos: lerInscritos(),
      conectado: navigator.onLine,
      conviteInstalacao: null,
      mensagem: ''
    };
  },
  methods: {
    adicionarInscrito() {
      const { nome, turma } = this.form;
      if (!nome || !turma) return;

      this.inscritos.push({ id: crypto.randomUUID(), nome, turma });
      this.form = { nome: '', turma: '' };
      this.salvarInscritos('Inscrição adicionada.');
    },
    removerInscrito(id) {
      this.inscritos = this.inscritos.filter(inscrito => inscrito.id !== id);
      this.salvarInscritos('Inscrição removida.');
    },
    salvarInscritos(mensagem) {
      try {
        localStorage.setItem(CHAVE_INSCRITOS, JSON.stringify(this.inscritos));
        this.mensagem = mensagem;
      } catch {
        this.mensagem = 'A alteração vale nesta sessão. O navegador não conseguiu salvá-la no aparelho.';
      }
    },
    async instalar() {
      const convite = this.conviteInstalacao;
      if (!convite) return;
      this.conviteInstalacao = null;
      await convite.prompt();
    }
  }
}).mount('#app');

window.addEventListener('online', () => { app.conectado = true; });
window.addEventListener('offline', () => { app.conectado = false; });
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  app.conviteInstalacao = event;
});
window.addEventListener('appinstalled', () => { app.conviteInstalacao = null; });

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(error => {
    console.warn('O navegador não conseguiu preparar o modo offline.', error);
  });
}
