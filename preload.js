const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
   listarProdutos:function() {
    console.log('3. Listar produtos') 


    return ipcRenderer.invoke('listar-produtos')
  
   },
   criarProduto:function(nome,quantidade,descricao) {
    console.log('4. Cheguei no criar produtos', nome, quantidade, descricao )

   return ipcRenderer.invoke('criar-produto', nome, quantidade, descricao)

   
   }
   })
