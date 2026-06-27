const { app, BrowserWindow, ipcMain } = require("electron");
const db = require("./db");

function criarJanela() {
  const janela = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      contextIsolation: true,
      preload: __dirname + "/preload.js",
    },
  });

  janela.loadFile("index.html");
}

app.whenReady().then(criarJanela);

ipcMain.handle("listar-produtos", async  function() {


 const[rows] = await db.query("SELECT * FROM products");
 return rows

})

ipcMain.handle("criar-produto", async function(event, nome, quantidade, descricao) {
  console.log(' Cheguei no ipcMain!!', nome, quantidade, descricao )

  await db.execute ("INSERT INTO products (nome, quantidade, descricao) VALUES (?, ?, ?)",
    [nome, quantidade, descricao]
  );
  console.log('Resultado:')

})