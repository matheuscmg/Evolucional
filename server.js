import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import jsonServer from 'json-server';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, 'db.json');
console.log('[custom] dbPath =', dbPath);

const adapter = new JSONFile(dbPath);
const db = new Low(adapter, null);

// Função para inicializar o banco - APENAS lê o arquivo existente
async function initDb() {
  await db.read();
  if (!db.data) {
    throw new Error('❌ Arquivo db.json não encontrado ou vazio. Certifique-se que o json-server está configurado.');
  }
}

await initDb();

const server = jsonServer.create();
const middlewares = jsonServer.defaults();

server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Content-Length, X-Requested-With');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

server.use(middlewares);
server.use(jsonServer.bodyParser);

// utilitário
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

server.post('/students/generate', async (req, res) => {
  try {
    // Sempre lê o arquivo EXISTENTE (mantém todos os dados)
    await db.read();
    
    if (!db.data) {
      return res.status(500).json({ 
        error: 'Arquivo db.json não encontrado. Certifique-se que o json-server está configurado.' 
      });
    }

    const { degrees = [], classes = [], students = [] } = db.data;

    console.log('[generate] degrees.len=', degrees.length, 'classes.len=', classes.length, 'students.len=', students.length);

    if (!degrees.length) {
      console.error('[generate] Erro: Nenhum grau de ensino encontrado no db.json');
      return res.status(400).json({ error: 'Nenhum grau de ensino encontrado no banco de dados' });
    }
    
    if (!classes.length) {
      console.error('[generate] Erro: Nenhuma turma encontrada no db.json');
      return res.status(400).json({ error: 'Nenhuma turma encontrada no banco de dados' });
    }

    // Calcula o próximo ID disponível baseado nos estudantes EXISTENTES
    const maxId = students.length ? Math.max(...students.map(s => {
      const id = Number(s.id);
      return isNaN(id) ? 0 : id;
    })) : 0;

    console.log('[generate] Próximo ID disponível:', maxId + 1);
    console.log('[generate] Dados existentes preservados - apenas ADICIONANDO 300 alunos');

    // Lista de nomes fictícios para variar
    const nomes = [
      'Ana', 'João', 'Maria', 'Pedro', 'Carla', 'Bruno', 'Julia', 'Carlos',
      'Beatriz', 'Felipe', 'Fernanda', 'Gabriel', 'Letícia', 'Lucas', 'Marina',
      'Rafael', 'Sophia', 'Thiago', 'Valentina', 'Vitor', 'Alice', 'André',
      'Camila', 'Diego', 'Eduarda', 'Fábio', 'Giovanna', 'Henrique', 'Isabela'
    ];
    
    const sobrenomes = [
      'Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves',
      'Pereira', 'Lima', 'Gomes', 'Costa', 'Ribeiro', 'Martins', 'Carvalho',
      'Almeida', 'Lopes', 'Soares', 'Fernandes', 'Vieira', 'Barbosa'
    ];

    // Gera APENAS os 300 novos alunos
    const newStudents = Array.from({ length: 300 }, (_, i) => {
      const degree = pick(degrees);
      const classe = pick(classes);
      const nome = pick(nomes);
      const sobrenome = pick(sobrenomes);
      
      return {
        id: String(maxId + i + 1),
        name: `${nome} ${sobrenome}`,
        ra: Math.floor(Math.random() * 900000 + 100000),
        degreeId: Number(degree.id),
        classId: Number(classe.id),
      };
    });

    // IMPORTANTE: Preserva TODOS os dados existentes, apenas adiciona os novos estudantes
    db.data.students = [...students, ...newStudents];
    
    // Salva APENAS os students atualizados, mantendo todo o resto igual
    await db.write();

    console.log(`[generate] ✅ ${newStudents.length} alunos ADICIONADOS com sucesso!`);
    console.log(`[generate] Total de alunos no banco: ${db.data.students.length}`);
    console.log('[generate] 🔒 Todos os outros dados (degrees, classes, teachers, etc.) preservados');
    
    return res.status(200).json({
      message: `${newStudents.length} alunos adicionados com sucesso!`,
      totalStudents: db.data.students.length,
      previousStudents: students.length,
      newStudentsCount: newStudents.length,
      sampleNewStudents: newStudents.slice(0, 3) // Mostra apenas 3 exemplos
    });
    
  } catch (error) {
    console.error('[generate] ❌ Erro ao gerar alunos:', error);
    return res.status(500).json({ 
      error: 'Erro interno do servidor',
      details: error.message 
    });
  }
});

// Endpoint adicional para limpar todos os estudantes (útil para testes)
server.delete('/students/clear', async (req, res) => {
  try {
    await db.read();
    const totalBefore = db.data.students.length;
    db.data.students = [];
    await db.write();
    
    console.log(`[clear] ${totalBefore} alunos removidos`);
    return res.status(200).json({ 
      message: `${totalBefore} alunos removidos com sucesso!` 
    });
  } catch (error) {
    console.error('[clear] Erro ao limpar alunos:', error);
    return res.status(500).json({ error: 'Erro ao limpar alunos' });
  }
});

// Endpoint para verificar status
server.get('/status', async (req, res) => {
  try {
    await db.read();
    return res.status(200).json({
      studentsCount: db.data.students.length,
      degreesCount: db.data.degrees.length,
      classesCount: db.data.classes.length,
      dbPath: dbPath
    });
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao verificar status' });
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Servidor custom rodando na porta ${PORT}`);
  console.log(`📁 Usando banco de dados: ${dbPath}`);
});