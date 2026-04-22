<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Consulta de CEP</title>
</head>
<body>
  <h1>Consulta de Endereço por CEP</h1>

  <label for="cep">CEP</label>
  <input type="text" id="cep" placeholder="Digite 8 dígitos" maxlength="8" />
  <button type="button" onclick="buscarCep()">Buscar</button>

  <p id="mensagem"></p>

  <label for="logradouro">Logradouro</label>
  <input type="text" id="logradouro" readonly />

  <label for="bairro">Bairro</label>
  <input type="text" id="bairro" readonly />

  <label for="cidade">Cidade</label>
  <input type="text" id="cidade" readonly />

  <label for="uf">UF</label>
  <input type="text" id="uf" readonly />

  <script src="app.js"></script>
</body>
</html>